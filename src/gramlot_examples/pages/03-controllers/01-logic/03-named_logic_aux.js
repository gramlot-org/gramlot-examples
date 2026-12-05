/**
 * The browser file of the lesson 03-named_logic. It adds its methods to the proxy `logic`:
 * `func='finalPrice'` in the page names the method `gramlot.logic.finalPrice`.
 */
gramlot.addProxy('logic', {
    /** A formula method receives the resolved parameters and returns the result. */
    finalPrice(kwargs) {
        const {price, threshold} = kwargs;
        if (price == null) return null;
        return price >= threshold ? Math.round(price * 90) / 100 : price;
    },

    /** A controller method receives its node and the parameters; `this` is the group. */
    countChange(node, kwargs) {
        this.changes = (this.changes ?? 0) + 1;
        node.SET('.changes', this.changes);
        node.SET('.reason', `${kwargs._reason}: price ${kwargs.price}`);
    },
});
