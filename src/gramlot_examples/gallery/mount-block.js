// Trusted gallery documents. The offline packager supplies declared companions.
import {readGrmlt} from '@gramlot/gramlot/documents';

export function mountBlock(parent, block, datapath, packaged = false) {
    const deps = block.dependencies;
    if (block.version !== 1 || deps.endpoints.length || deps.resources.length ||
        (!packaged && (deps.collections.length || deps.logic.length || deps.styles.length || deps.sharedStyles?.length))) {
        throw Error('Unsupported block dependencies');
    }
    if (deps.data.scope === 'page') {
        if (datapath !== null) throw Error('This lesson requires an isolated page');
    } else if (typeof datapath !== 'string' || !/^[a-zA-Z_]\w*$/.test(datapath)) {
        throw Error('Expected an instance name');
    }
    const {source,data} = readGrmlt(block.grmlt);
    if (source.length !== 1 || source.getNodes()[0].label !== 'pageRoot') throw Error('Expected one pageRoot');
    if (data) {
        for (const node of data.getNodes()) {
            parent.dataSetter({destination_path:node.label,value:node.getValue()});
        }
    }
    const region = parent.div(datapath ? {datapath} : {});
    region.setValue(source);
    return region;
}
