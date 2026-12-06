/**
 * The browser file of the lesson 04-callback_select. It adds its methods to the proxy `logic`:
 * the name `createSamples` in the page names the method `gramlot.logic.createSamples`.
 */
gramlot.addProxy('logic', {
    createSamples(node) {
        for (let i = 1; i <= 100; i++) {
            const number = String(i).padStart(3, '0');
            const id = `item_${number}`;
            const value = Math.floor(Math.random() * 100);
            node.SET(`samples.${id}.id`, id);
            node.SET(`samples.${id}.name`, `Sample ${number} — value ${value}`);
        }
        node.SET('choice', 'item_001');
    },
    searchChoices(node, kw) {
        const rows = node.GET('samples').getNodes().map(item => ({
            id: item.getValue().getItem('id'),
            name: item.getValue().getItem('name')
        }));
        return {
            rows: rows.filter(row => kw._id != null ? row.id === kw._id
                : row.name.toLocaleLowerCase().includes(kw._querystring.toLocaleLowerCase())),
            identifier: 'id', caption: 'name'
        };
    },
});
