import test from 'node:test';
import assert from 'node:assert/strict';
import {registeredModules,moduleBag} from '../src/gramlot_examples/gallery/modules.js';
const registration={catalog:{id:'mobile',title:'Mobile',visibility:'native',entries:[
    {id:'camera',title:'Camera',path:'camera',capabilities:['camera'],requires:[]},
    {id:'push',title:'Push',path:'push',capabilities:['push'],requires:['pushRegistration']}
]},mount:'/gallery/mobile',integration:'/gallery/mobile/provider.js',prerequisites:[]};
test('host registration preserves prerequisites independently from menu visibility',()=>{
    assert.deepEqual(registeredModules([registration])[0].entries.map(e=>e.id),['camera']);
    assert.equal(moduleBag([registration]).getItem('mobile').length,1);
    assert.equal(registeredModules([{...registration,prerequisites:['pushRegistration']}])[0].entries.length,2);
});
test('module identity and paths cannot escape the local mount',()=>{
    for(const mount of ['//evil/a','/../a','/x/%2e','https://evil','/x?q=1'])assert.throws(()=>registeredModules([{...registration,mount}]));
    assert.throws(()=>registeredModules([registration,registration]));
});
