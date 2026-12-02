const finishes = [
    {id: 'matte', name: 'Matte'},
    {id: 'satin', name: 'Satin'},
    {id: 'gloss', name: 'Gloss'},
];

export class Logic {
    searchFinishes(node, {_id, _querystring}) {
        const rows = _id != null
            ? finishes.filter(row => row.id === _id)
            : finishes.filter(row => row.name.toLowerCase().includes(_querystring.toLowerCase()));
        return {rows, identifier: 'id', caption: 'name'};
    }
}
