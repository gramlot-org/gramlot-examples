"""Load and save an Asqueel customer; the binder carries records and outcomes."""
from genro_bag import Bag
from gramlot import Page as BasePage, PageStore as BasePageStore

CHOICES = 20


class Page(BasePage):

    def main(self, root):
        pane = root.div(datapath='view', style='padding:20px;max-width:700px;display:grid;gap:10px')
        pane.dataBinder('.request', 'request')
        pane.dataBinder('.customer', 'customer')
        pane.dataBinder('.customers', 'customers')
        pane.filteringSelect(id='customer-choice', value='^.choice', values='^.customers.values', separator=';',
                             lbl='Customer to load', placeholder='Type part of a name')
        pane.dataController("this.SET('.request.pkey', choice)", choice='^.choice', _if='choice')
        pane.html_label('Customer ID to load', for_='customer-key')
        pane.input(id='customer-key', value='^.request.pkey')
        pane.button('Reload customer', id='reload-customer',
                    action="gramlot.publish({topic: 'reload_customer', server: true}, {});")
        pane.div('^.customer?pkey', lbl='Loaded ID', id='loaded-key')
        pane.html_label('Name', for_='customer-name')
        pane.input(id='customer-name', value='^.customer.record.name')
        pane.html_label('Email', for_='customer-email')
        pane.input(id='customer-email', value='^.customer.record.email')
        pane.button('Save customer', id='save-customer',
                    action="gramlot.publish({topic: 'save_customer', server: true}, {});")
        results = pane.formlet(columns=3, col_min_width="12rem")
        results.div('^.customer?status', lbl='Status', id='customer-status')
        results.div('^.customer.error', lbl='Error', id='customer-error')
        results.div(self.page_id, lbl='Page ID', id='current-page-id')
        pane.a('Open a connected customer window', href='./01_customer', target='_blank',
               rel='opener', id='open-customer-window')


class PageStore(BasePageStore):
    def main(self, root):
        self.data.set_item('request', Bag({'pkey': ''}))
        self.data.set_item('customer', Bag({'record': Bag(), 'error': ''}),
                           _attributes={'status': 'unset', 'pkey': None})
        self.data.set_item('customers', Bag({'values': ''}))
        root.dataController(func='load_customer', pkey='^request.pkey', subscribe_reload_customer=True)
        root.dataController(func='save_customer', subscribe_save_customer=True)
        root.dataController(func='list_customers', _onStart=True)

    def list_customers(self, node):
        """Offer the first customers by key and load the first one by name."""
        db = self.db()
        try:
            rows = db.table('app.customer').query(columns='$id,$name', order_by='$id', limit=CHOICES).fetch()
            db.commit()
        except Exception as error:
            db.rollback()
            self.status('error', str(error))
            return
        rows = sorted(rows, key=lambda row: (row['name'] or '', row['id']))
        # A choice is code:caption; ';' separates the choices.
        self.data.set_item('customers.values', ';'.join(
            f"{row['id']}:{(row['name'] or row['id']).replace(';', ',')}" for row in rows))
        if rows and not self.data.get_item('request.pkey'):
            self.data.set_item('request.pkey', rows[0]['id'])

    def status(self, value, error=''):
        self.data.set_item('customer.error', error)
        self.data.get_node('customer').set_attr({'status': value})

    def load_customer(self, node, pkey):
        if pkey is None or pkey == '':
            return
        self.status('loading')
        db = self.db()
        try:
            row = db.table('app.customer').query(where='$id=:pkey', pkey=pkey).fetchRecord()
            record = Bag(dict(row.items()))
            db.commit()
        except Exception as error:
            db.rollback()
            self.status('error', str(error))
            return
        self.data.set_item('customer.record', record)
        self.data.get_node('customer').set_attr({'pkey': pkey})
        self.status('loaded')

    def save_customer(self, node):
        pkey = self.data.get_node('customer').attr['pkey']
        if pkey is None:
            self.status('error', 'Load a customer before saving.')
            return
        name = self.data.get_item('customer.record.name')
        email = self.data.get_item('customer.record.email')
        if not isinstance(name, str) or not name.strip():
            self.status('error', 'Name is required.')
            return
        if not isinstance(email, str) or not email.strip():
            self.status('error', 'Email is required.')
            return
        self.status('saving')
        db = self.db()
        try:
            table = db.table('app.customer')
            table.query(where='$id=:pkey', pkey=pkey).fetchRecord()
            table.update({'name': name.strip(), 'email': email.strip()}, pkey=pkey)
            row = table.query(where='$id=:pkey', pkey=pkey).fetchRecord()
            record = Bag(dict(row.items()))
            db.commit()
        except Exception as error:
            db.rollback()
            self.status('error', str(error))
            return
        self.data.set_item('customer.record', record)
        self.status('saved')
