import {readFile} from 'node:fs/promises';
import {Bag,createDecimal,PageStore as BasePageStore} from '@gramlot/gramlot/page';
import {SqlBuilder} from '@asqueel/asqueel-js';
import {openNodePostgres} from '@asqueel/asqueel-js/adapters/postgres';
const limits=['100','500','1000','2000','5000','10000','20000','50000','100000','200000','500000'];
const fields=['id','customer_name','state','invoice_number','invoice_date','product_code','description','quantity','unit_price','tot_price'];
const columns='$id,@invoice_id.@customer_id.account_name AS customer_name,@invoice_id.@customer_id.state AS state,@invoice_id.inv_number AS invoice_number,@invoice_id.date AS invoice_date,@product_id.code AS product_code,@product_id.description AS description,$quantity,$unit_price,$tot_price';
export class PageStore extends BasePageStore {
    main(root) {
        this.owner='grid_'+crypto.randomUUID().replaceAll('-','');this.limit=null;this.revision=0;this.seed='';this.sort='';this.threshold=100;
        this.pending=Promise.resolve();this.data.setItem('selection_ready',true);this.data.setItem('selection_window',new Bag());
        root.dataController({func:'selection_request',subscribe_selection_request:true});
    }
    selection_request(node,request) {
        this.pending=this.pending.then(async()=>{
            if(this.closed)return;
            try{const result=await this.window(request);if(!this.closed)this.data.setItem('selection_window',result);}
            catch(error){if(!this.closed)this.data.setItem('selection_window',new Bag({request_id:request.request_id,error:error.message}));}
        });
    }
    async connect() {
        if(this.db)return;
        const source=(await readFile(new URL('./invoice_model.tytx',import.meta.url),'utf8')).trim();
        this.adapter=await openNodePostgres({host:process.env.PGHOST,database:process.env.PGDATABASE,options:'-c statement_timeout=120000'},{readOnly:false});
        this.db=SqlBuilder.fromTytx(source).queries(this.adapter);this.table=this.db.table('invc.invoice_row');
    }
    async window({request_id,limit,seed,sorted_by,start,count,refresh=false}) {
        if(!limits.includes(limit)||!Number.isSafeInteger(start)||start<0||!Number.isSafeInteger(count)||count<1||count>1000||typeof refresh!=='boolean'||typeof seed!=='string'||typeof sorted_by!=='string')throw new Error('Invalid selection request');
        const seen=new Set(),criteria=sorted_by?sorted_by.split(',').map(p=>{const [field,direction,...rest]=p.split(':');if(rest.length||!fields.includes(field)||!['a','d'].includes(direction)||seen.has(field))throw new Error('Invalid sort column');seen.add(field);return [field,direction];}):[];
        await this.connect();const changed=refresh||limit!==this.limit;
        if(changed){let tick=performance.now();const selected=Math.min(Number(limit),await this.table.query().count());this.timings={count_ms:performance.now()-tick,materialize_ms:0,search_ms:0,sort_ms:0};
            const query=this.table.query({columns,order_by:'$id',limit:Number(limit)});tick=performance.now();
            if(selected>this.threshold){this.total=await query.fetch({destinationName:this.owner+':rows',cacheAdapter:this.adapter});this.timings.materialize_ms=performance.now()-tick;this.cached=true;this.records=null;}
            else {if(this.cached)await this.db.cleanupCachedTables(this.owner,this.adapter);this.cached=false;this.records=await query.fetch();this.total=this.records.length;}
            this.limit=limit;this.revision++;
        }
        const criteriaChanged=changed||seed!==this.seed||sorted_by!==this.sort;let records,window_ms=0;
        if(this.cached){const cache=this.table.cached(this.owner+':rows',this.adapter);
            if(changed||sorted_by!==this.sort){const tick=performance.now();await cache.sort(criteria.map(([f,d])=>'"'+f+'" '+(d==='a'?'ASC':'DESC')).join(', ')||null);this.timings.sort_ms=performance.now()-tick;}
            if(changed||seed!==this.seed){const tick=performance.now();this.total=await cache.search(seed.trim()||null);this.timings.search_ms=performance.now()-tick;}
            start=criteriaChanged?0:Math.min(start,Math.max(0,this.total-count));const tick=performance.now();records=await cache.fetch({start,count});window_ms=performance.now()-tick;
        }else{
            if(criteriaChanged){let tick=performance.now();const tokens=seed.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);this.resident=this.records.filter(row=>{const text=Object.values(row).filter(v=>typeof v==='string').join(' ').toLocaleLowerCase();return tokens.every(t=>text.includes(t));});this.timings.search_ms=performance.now()-tick;tick=performance.now();
                this.resident.sort((a,b)=>{for(const [field,d] of criteria){let x=a[field],y=b[field];if(['quantity','unit_price','tot_price'].includes(field)){x=x===null?null:Number(x);y=y===null?null:Number(y);}const cmp=x===y?0:x===null?1:y===null?-1:x<y?-1:1;if(cmp)return d==='a'?cmp:-cmp;}return 0;});this.timings.sort_ms=performance.now()-tick;this.total=this.resident.length;}
            records=this.resident;start=0;
        }
        if(criteriaChanged&&!changed)this.revision++;this.seed=seed;this.sort=sorted_by;
        const rows=new Bag();records.forEach((record,i)=>{const attrs=Object.fromEntries(fields.map(f=>[f,record[f]]));if(attrs.quantity!==null)attrs.quantity=Number(attrs.quantity);for(const f of ['unit_price','tot_price'])if(attrs[f]!==null)attrs[f]=createDecimal(String(attrs[f]));rows.setItem('r'+(start+i),null,attrs);});
        return new Bag({request_id,rows,window:{start,total:this.total,revision:this.revision,sortedBy:sorted_by},mode:this.cached?'cachedFetch':'resident',threshold:this.threshold,window_ms,...this.timings});
    }
    close() {
        if(this.closed)return;
        super.close();
        this.pending=this.pending.finally(async()=>{if(this.adapter){try{if(this.cached)await this.db.cleanupCachedTables(this.owner,this.adapter);}finally{await this.adapter.close();}}});
        this.pending.catch(error=>console.error('Cache cleanup failed',error));
    }
}
