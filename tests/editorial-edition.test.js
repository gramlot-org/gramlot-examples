import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';

const source=readFileSync(new URL('../src/gramlot_examples/gallery/editorial.js',import.meta.url),'utf8');

function fixture(){
    const objects=new Map();
    function store(value) {
        const bytes=JSON.stringify(value);
        const digest=createHash('sha256').update(bytes).digest('hex');
        objects.set('/gallery-live/objects/'+digest+'.json',bytes);
        return digest;
    }
    const body=store({key:'chart-bars',summary:'Bars',summaries:{},texts:{en:'Text'}});
    const index={path:'gallery/05-charts/01-bars',mount:'chart_gallery',groupKey:'charts',
        variants:['chart-bars'],title:'Bars',heading:'Charts',tags:['chart'],group:'Charts',
        section:'Charts',overview:'Overview',hint:'',intro:'Intro',labels:{title:{},heading:{},group:{},section:{},intro:{},overview:{},hint:{}}};
    const manifest={schema:3,status:'approved',source:'1'.repeat(40),revision:1,
        index:store({'chart-bars':{body,index}})};
    const calls=[];
    const root={document:{},location:{origin:'https://test'},async fetch(path){
        calls.push(path);
        if(path==='/gallery-live/manifest.json') return {ok:true,json:async()=>({...manifest})};
        return {ok:objects.has(path),arrayBuffer:async()=>new TextEncoder().encode(objects.get(path)).buffer};
    }};
    root.parent=root;
    function frame() {
        let proxy;
        runInNewContext(source,{window:{parent:root},location:root.location,
            gramlot:{addProxy:(_,p)=>{proxy=p;}},crypto,TextDecoder,AbortSignal,console:{warn(){}}});
        return proxy;
    }
    return {root,frame,manifest,calls,objects,body,store,index};
}

test('A later frame uses the document edition even with a different physical mount',async()=>{
    const f=fixture();
    const seen=[];
    await f.frame().load('*',null,key=>seen.push(key));
    f.manifest.revision=2;
    await f.frame().load('*','chart-bars',row=>seen.push(row.revision));
    await f.frame().load('*','chart-bars',row=>seen.push(row.revision));
    assert.deepEqual(seen,['chart-bars',1,1]);
    assert.equal(f.calls.length,3);
    f.root.document={};
    await f.frame().load('*','chart-bars',row=>seen.push(row.revision));
    assert.equal(seen.at(-1),2);
});

test('Failed editions stay pinned and cannot introduce code, drafts or corrupt objects',async()=>{
    for(const mutate of [
        f=>{f.manifest.status='draft';},
        f=>{f.manifest.code={};},
        f=>{f.manifest.index='../other';},
        f=>{f.manifest.revision=0;},
        f=>{f.objects.clear();},
        f=>{f.objects.set('/gallery-live/objects/'+f.body+'.json','{}');},
        f=>{const body=f.store({key:'chart-bars',summary:'Bars',summaries:{},texts:{en:'Text'},code:{}});
            f.manifest.index=f.store({'chart-bars':{body,index:f.index}});}
    ]){
        const f=fixture();mutate(f);
        const results=[];
        for(let i=0;i<2;i++) await f.frame().load('*','chart-bars',row=>results.push(row));
        assert.deepEqual(results,[]);
        assert.equal(f.calls.filter(url=>url.endsWith('manifest.json')).length,1);
    }
});

test('A slow Markdown render and a late build callback cannot replace approved text',async()=>{
    const script=readFileSync(new URL('../src/gramlot_examples/gallery/gallery_page.js',import.meta.url),'utf8');
    const target={ownerDocument:{defaultView:{}},querySelectorAll:()=>[]};
    let resolve,proxy,approved=false;
    const pending=new Promise(done=>{resolve=done;});
    const gallery={getItem:k=>({approvedOnly:approved,liveKey:'e01'})[k]};
    const gramlot={addProxy:(_,p)=>{proxy=p;},dom:{getDomNode:()=>target},
        data:{getItem:k=>k==='_gramlot.gallery'?gallery:'it'},
        galleryEditorial:{load:async(keys,key,apply)=>apply({texts:{it:'Nuovo',en:'New'}})}};
    runInNewContext(script.replace(/^import .*$/m,''),{gramlot,renderMarkdownHtml:text=>text==='slow'?pending:text});
    const old=proxy.showExplanation(null,{text:'slow'});
    approved=true;
    await proxy.showExplanation(null,{text:'New'});
    resolve('Obsolete');
    await old;
    assert.equal(target.innerHTML,'Nuovo');
    await proxy.showExplanation(null,{text:'Embedded'});
    assert.equal(target.innerHTML,'Nuovo');
});
