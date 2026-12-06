/**
 * The browser file of the lesson 04-validation_engine. It adds its methods to the proxy `logic`:
 * the name `checkNickname` in the page names the method `gramlot.logic.checkNickname`.
 */
gramlot.addProxy('logic', {
    checkNickname(node, {value}) {
        return value.toLowerCase() === 'admin' ? {errorcode:'reserved',message:'Choose a nickname other than admin.'} : true;
    },
    accepted(node, {value}) { node.SET('.validation_status', 'Accepted: ' + value); },
    rejected(node, {result}) { node.SET('.validation_status', 'Rejected: ' + result.error); },
});
