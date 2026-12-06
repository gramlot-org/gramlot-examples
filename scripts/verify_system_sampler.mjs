// Run on each target OS; an optional URL selects an installed copy of the sampler.
import assert from 'node:assert/strict';
const {SystemSampler}=await import(process.argv[2]||new URL('../src/gramlot_examples/advanced_gallery/system_sampler.js',import.meta.url));
const sampler=new SystemSampler();
const control={getItem:path=>path==='window'?'60':path==='process_limit'?'20':true};
function finite(value){
    if(typeof value==='number')assert(Number.isFinite(value));
    else if(value&&typeof value==='object')Object.values(value).forEach(finite);
}
for(let sample=1;sample<=2;sample++){
    const metrics=await sampler.sample(control);
    for(const key of ['cores','processes','disk_usage','interfaces','process_memory']) assert(metrics[key].length,key);
    assert(metrics.process_memory.some(row=>row.memory_mib>0));
    assert.equal(metrics.samples,sample);finite(metrics);
    console.log(`${process.platform}: sample ${sample}, CPU/memory/processes/network/disks passed`);
    await new Promise(resolve=>setTimeout(resolve,500));
}
sampler.resetRates();
await assert.rejects(sampler.sample({getItem:()=>'-1'}),/Invalid history/);
