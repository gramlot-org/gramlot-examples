/**
 * The browser file of the lesson 03-data_exchange. It adds its methods to the proxy `logic`:
 * the name `inspect` in the page names the method `gramlot.logic.inspect`.
 */
gramlot.addProxy('logic', {
    inspect(node) {
        const record = node.GET('.record');
        node.SET('.types', `name: ${typeof record.getItem('name')}
seats: ${typeof record.getItem('seats')}
confirmed: ${typeof record.getItem('confirmed')}
note: ${record.getItem('note') === null ? 'null' : typeof record.getItem('note')}
city: ${record.getItem('address.city')}`);
    },
    save(node) { this.page.utl.inout.save('exchange.record', 'registration.tytx.json'); node.SET('.status', 'TYTX download requested'); },
    async restore(node) {
        try {
            await this.page.utl.inout.restore('exchange.record');
            this.inspect(node); node.SET('.status', 'Restored typed Data');
        } catch (error) { node.SET('.status', error.message); }
    },
    exportJson() { this.page.utl.inout.download('exchange.record', 'registration.json', 'json'); },
    exportXml() { this.page.utl.inout.download('exchange.record', 'registration.xml', 'xml'); },
    previewMail(node) { node.SET('.mail', this.page.utl.inout.mailText('exchange.record')); },
});
