"""Compare read-only PostgreSQL lesson RPCs on mounted gallery URLs.

Usage: python scripts/verify_postgres_gallery_parity.py PYTHON_MOUNT NODE_MOUNT [RUST_MOUNT]
Only report case names, counts and field paths. Never print customer records.
"""
import argparse
from contextlib import contextmanager
from datetime import date
from decimal import Decimal
from http.cookiejar import CookieJar
import json
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit
from urllib.request import HTTPCookieProcessor, Request, build_opener
from uuid import uuid4

from genro_bag import Bag
from genro_tytx import to_tytx
from gramlot.documents import read_answer


@contextmanager
def lesson(mount, slug):
    url = mount.rstrip('/') + '/' + slug
    http = build_opener(HTTPCookieProcessor(CookieJar()))
    with http.open(url, timeout=30) as response:
        html = response.read().decode()
    marker = 'new PageBootstrap('
    position = html.find(marker)
    if position < 0:
        raise ValueError('missing page bootstrap')
    options, _ = json.JSONDecoder().raw_decode(html[position + len(marker):])
    config = options['config']

    def post(path, body):
        destination = urljoin(url, path)
        if urlsplit(destination)[:2] != urlsplit(url)[:2]:
            raise ValueError('cross-origin page transport')
        request = Request(destination, data=body.encode(), headers={'Content-Type': 'application/json'})
        with http.open(request, timeout=60) as response:
            return response.read().decode()

    def read(method, **params):
        request_id = uuid4().hex
        payload = to_tytx({'id': request_id, 'pageId': config['pageId'], 'contentType': 'data',
                           'name': method, 'params': params})
        answer, blocks = read_answer(post(config['rpcUrl'], payload))
        if answer.get('error'):
            raise RuntimeError(f"{method} RPC {answer['error'].get('code', 'error')}")
        if answer['id'] != request_id:
            raise ValueError('unexpected RPC identifier')
        return blocks[0] if blocks else answer['value']

    try:
        yield read
    finally:
        post(config['closeUrl'], json.dumps({'pageId': config['pageId']}))


def invoice_rows(read, limit):
    selection = read('load_rows', limit=str(limit))
    if not isinstance(selection, Bag):
        raise ValueError('selection is not a Bag')
    nodes = selection['rows'].nodes
    if (len(nodes), selection['count'], selection['requested']) != (limit, limit, limit):
        raise ValueError(f'expected {limit} invoice rows')
    fields = {'id', 'customer_name', 'state', 'invoice_number', 'invoice_date', 'product_code',
              'description', 'quantity', 'unit_price', 'tot_price'}
    for n in nodes:
        if set(n.attr) != fields:
            raise ValueError('unexpected grid schema')
    for field, cls in [('id', str), ('invoice_date', date), ('quantity', int),
                       ('unit_price', Decimal), ('tot_price', Decimal)]:
        values = [n.attr[field] for n in nodes if n.attr[field] is not None]
        if not values or any(type(v) is not cls for v in values):
            raise ValueError(f'expected {cls.__name__} in {field}')
    return [{'label': n.label, **n.attr} for n in nodes]


def record_tree_snapshot(read):
    """Compare the same complete branch and require the customer to own its invoice."""
    def level(path, kind):
        bag = read('invoice_tree', path=path)
        expected = {'customer': 'relManyResolver', 'invoice': 'relManyResolver',
                    'line': 'relOneResolver', 'product': None}
        for node in bag.nodes:
            attrs = node.attr
            if attrs.get('_resolver_name') != expected[kind]:
                raise ValueError(f'wrong resolver for {kind}')
            if kind in ('customer', 'invoice') and attrs['_relation_value'] != node.label[2:]:
                raise ValueError('wrong parent key')
            if kind == 'line' and attrs.get('_auto_relation_value') != 'product_id':
                raise ValueError('missing product key binding')
        rows = [dict(key=node.label, caption=node.attr['caption'], kind=node.attr['node_kind'])
                for node in bag.nodes]
        if not rows or any(row['kind'] != kind for row in rows):
            raise ValueError(f'missing or unexpected {kind} nodes')
        return rows

    customers = level('', 'customer')
    if len(customers) != 25:
        raise ValueError('expected the first 25 customers')
    owner = customers[0]['key']
    invoices = level(owner, 'invoice')
    invoice = owner + '.' + invoices[0]['key']
    lines = level(invoice, 'line')
    line = invoice + '.' + lines[0]['key']
    products = level(line, 'product')
    if len(read('invoice_tree', path=line, attributes={'_relation_value': 'wrong-key'})):
        raise ValueError('invoice line accepted a different product')
    if len(products) != 1:
        raise ValueError('expected a single related product')
    foreign = '.'.join([customers[1]['key'], invoices[0]['key'], lines[0]['key']])
    if len(read('invoice_tree', path=foreign)):
        raise ValueError('invoice line was returned under another customer')
    return {'customers': customers, 'invoices': invoices, 'lines': lines, 'products': products}


def snapshot(mount, slug):
    with lesson(mount, slug) as read:
        if slug.endswith('/03-customer_invoices'):
            return record_tree_snapshot(read)
        if slug.startswith('82-'):
            return {f'grid-{limit}': invoice_rows(read, limit) for limit in [1000, 100]}

        args = dict(table='invc.customer', caption_field='account_name', condition='$state=:state', state='VIC')
        if slug.startswith('87-'):
            result = read('load_customers', state='VIC')
            rows = [node.attr for node in result['rows'].nodes]
            if result['count'] != 25 or len(rows) != 25 or any(row['state'] != 'VIC' for row in rows):
                raise ValueError('expected 25 Victorian customers')
            empty = read('load_customers', state='absent')
            if empty['count'] or len(empty['rows']):
                raise ValueError('expected empty state selection')
            return {'selection': rows, 'missing-state': []}
        if slug.startswith(('88-', '89-')):
            choices = read('dbSelect', **args, select_qs='', limit=10)
            ids = [row[choices['identifier']] for row in choices['rows']]
            if not ids:
                raise ValueError('missing customers for the lookup')
            if slug.startswith('88-'):
                record = read('load_customer', customer_id=ids[0])
                values = dict(record.items())
                if values['id'] != ids[0] or values['state_name'] != 'Victoria':
                    raise ValueError('customer record or state relation differs')
                if len(read('load_customer', customer_id='absent')):
                    raise ValueError('expected an empty missing record')
                return {'record': [values], 'missing-record': []}
            empty = read('load_invoice_relations', customer_id='absent')
            if empty['count'] or len(empty['rows']):
                raise ValueError('expected empty invoice lines for an unknown customer')
            for customer_id in ids:
                result = read('load_invoice_relations', customer_id=customer_id)
                rows = [node.attr for node in result['rows'].nodes]
                if rows:
                    if len(rows) != result['count'] or len(rows) > 25:
                        raise ValueError('unexpected number of invoice lines')
                    for row in rows:
                        if type(row['invoice_date']) is not date or not row['product_code'] or not row['description']:
                            raise ValueError('expected typed dates and related products')
                    return {'related-lines': rows, 'missing-customer': []}
            raise ValueError('expected invoice lines for at least one customer')
        if 'checkbox' in slug:
            choices = read('dbSelect', **args, select_qs='', limit=None)
            if len(choices['rows']) <= 10:
                raise ValueError('expected complete customer options')
            return {'multiple': choices}
        states = read('dbSelect', table='invc.state', caption_field='name', select_qs='', limit=10)
        customers = read('dbSelect', **args, select_qs='', limit=10, auxColumns='@state.name')
        if not states['rows'] or len(customers['rows']) != 10:
            raise ValueError('missing selector rows')
        selected = read('dbSelect', **args, select_id=customers['rows'][0][customers['identifier']])
        if len(selected['rows']) != 1:
            raise ValueError('customer lookup failed')
        return {'states': states, 'customers': customers, 'by-id': selected}


def compare(left, right, path):
    if type(left) is not type(right):
        raise ValueError(f'{path} type differs')
    if isinstance(left, dict):
        if left.keys() != right.keys():
            raise ValueError(f'{path} fields differ')
        for key in left:
            compare(left[key], right[key], f'{path}.{key}')
    elif isinstance(left, list):
        if len(left) != len(right):
            raise ValueError(f'{path} count differs ({len(left)} vs {len(right)})')
        for index, (a, b) in enumerate(zip(left, right)):
            compare(a, b, f'{path}[{index}]')
    elif left != right:
        raise ValueError(f'{path} value differs')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('python_mount')
    parser.add_argument('node_mount')
    parser.add_argument('rust_mount', nargs='?')
    args = parser.parse_args()
    servers = [('Python', args.python_mount), ('Node', args.node_mount)]
    if args.rust_mount:
        servers.append(('Rust', args.rust_mount.rstrip('/') + '/pages'))
    ok = True
    for slug in ['81-asqueel/01-state_customers', '81-asqueel/02-checkbox_customers', '82-grid-database/02-invoice_rows',
                 '87-db-selection/01-customer_list', '88-db-record/01-customer_record',
                 '89-invoice-relations/01-invoice_relations', '89-invoice-relations/03-customer_invoices']:
        results = {}
        for name, mount in servers:
            try:
                cases = snapshot(mount, slug)
                results[name] = cases
                print(f'{name} {slug}:', ', '.join(f'{case}={len(rows if isinstance(rows, list) else rows["rows"])}'
                                                     for case, rows in cases.items()))
            except HTTPError as error:
                ok = False
                print(f'{name} {slug}: HTTP {error.code}')
            except (ValueError, RuntimeError) as error:
                ok = False
                print(f'{name} {slug}: {error}')
        if 'Python' in results:
            for name, cases in results.items():
                if name == 'Python':
                    continue
                try:
                    compare(results['Python'], cases, slug)
                    print(f'PASS Python/{name} {slug}')
                except ValueError as error:
                    ok = False
                    print(f'FAIL Python/{name} {error}')
    return 0 if ok else 1


if __name__ == '__main__':
    raise SystemExit(main())
