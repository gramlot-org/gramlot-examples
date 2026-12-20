// Every navigable variant needs a reviewed fingerprint or a specific external dependency.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guide, lessons} from '../src/gramlot_examples/gallery/guide.js';
import {baseOf, fingerprint, reviewed} from '../src/gramlot_examples/gallery/serverless.js';

const excluded = {
    'remote data, validation or actions': 'w16 checkbox-tree menu-06 menu-01 c09 c10 c11 c08 grid-10 c12 c13 c14 w25 form-state',
    'file service': 'upload_queue attachment_manager editable_image',
    'database': 'base-asqueel-01 base-asqueel-04 base-asqueel-05 base-asqueel-03 base-asqueel-06 asqueel-relations-01 asqueel-relations-02 asqueel-relations-03 asqueel-only-01',
    'report endpoints': 'chart-reports-01 chart-reports-03 chart-reports-02 chart-reports-05 chart-reports-06',
    'live service': 'pagestore-01 pagestore-02 pagestore-03 pagestore-04 chat-01 ai-01 ai-02 system-monitor-01',
    'other pages or gallery settings': 'l08 gallery-tray c19 signal-console menu-11',
};
const skipped = new Set(Object.values(excluded).flatMap(keys=>keys.split(' ')));
const included = new Set();
for (const section of guide) for (const group of section.groups) for (const page of group.pages) {
    for (const key of page.variants) {
        if (skipped.delete(key)) continue;
        const {path} = lessons.get(key);
        assert.ok(Object.hasOwn(reviewed,path), 'Review offline support for '+key);
        assert.equal(reviewed[path],fingerprint(path),'Review changed lesson '+key);
        assert.doesNotMatch(readFileSync(baseOf(path)+'.js','utf8'),
            /\.registerEndpoint\(|\.dataRpc\(|\.dataRemote\(|\.remoteSource\(|\.registerRpc\(/,key);
        included.add(path);
    }
}
assert.deepEqual(skipped,new Set());
assert.deepEqual(included,new Set(Object.keys(reviewed)));
console.log(included.size+' offline variants reviewed');
