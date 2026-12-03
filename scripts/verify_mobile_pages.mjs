const origin=(process.argv[2]||'18095').startsWith('http')?process.argv[2]:`http://127.0.0.1:${process.argv[2]||18095}`;
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFileSync} from 'node:fs';
const catalog=JSON.parse(readFileSync(new URL('../src/gramlot_examples/public-module/mobile_application/catalog.json', import.meta.url)));
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {const p=await b.newPage();let errors=[];p.on('pageerror',e=>errors.push(e.message));
for(const entry of catalog.entries.filter(e=>!e.requires.length)) {
 errors=[];await p.goto(`${origin}/gallery/mobile-application/${entry.path}`);await p.locator('h1').first().waitFor({state:'visible'});assert.deepEqual(errors,[],entry.id); 
 console.log(entry.id,await p.locator('h1').allTextContents(),'passed');await p.evaluate(()=>gramlot.dispose());
}
}finally{await b.close()}
