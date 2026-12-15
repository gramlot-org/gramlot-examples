import {openNodePostgres} from '@asqueel/asqueel-js/adapters/postgres';
import {SqlBuilder} from '@asqueel/asqueel-js';
import {readFile} from 'node:fs/promises';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {Bag} from '@gramlot/gramlot/page';

const states={NSW:'New South Wales',VIC:'Victoria',QLD:'Queensland',SA:'South Australia',WA:'Western Australia',TAS:'Tasmania',NT:'Northern Territory',ACT:'Australian Capital Territory'};
const suffix={NSW:'NSW',VIC:'Vic.',QLD:'Qld',SA:'SA',WA:'WA',TAS:'Tas.',NT:'NT',ACT:'ACT'};
export const dataRoot=join(process.env.GRAMLOT_GALLERY_SHARED ?? '/gallery-shared','chart-data');
const geographyCache=new Map();
const loadJSON=async file=>JSON.parse(await readFile(join(dataRoot,file),'utf8'));
export const stateGeoJSON=()=>JSON.parse(readFileSync(join(dataRoot,'states.geojson'),'utf8'));
const stateCodes=Object.fromEntries(Object.entries(states).map(([code,name])=>[name,code]));
export const codedGeoJSON=()=>({type:'FeatureCollection',features:stateGeoJSON().features.filter(f=>f.properties.name in stateCodes).map(f=>({...f,properties:{...f.properties,name:stateCodes[f.properties.name]}}))});

async function session(work) {
    const db=await openNodePostgres({host:process.env.PGHOST,database:process.env.PGDATABASE,options:'-c default_transaction_read_only=on -c statement_timeout=120000'});
    try {await db.execute('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');const result=await work(db);await db.execute('COMMIT');return result;}
    finally {await db.close();}
}
function recordsBag(records) {const rows=new Bag();for(const [i,row] of records.entries())rows.setItem(`r${i}`,null,row);return rows;}
function selectedYear(year) {if(typeof year!=='string'||!/^\d{4}$/.test(year)||Number(year)<1901||Number(year)>9998)throw new Error('Year outside supported date range');return Number(year);}
export const reports={
    async read(year) {
        const y=selectedYear(year);
        const records=await session(db=>db.query(`WITH annual AS (
            SELECT s.code,s.name,extract(year from i.date)::int AS year,sum(i.total) AS revenue,count(DISTINCT i.customer_id) AS customers
            FROM invc.invc_invoice i JOIN invc.invc_customer c ON c.id=i.customer_id JOIN invc.invc_state s ON s.code=c.state
            WHERE i.date >= $1::date AND i.date < $2::date GROUP BY s.code,s.name,extract(year from i.date))
            SELECT c.code,c.name AS territory,c.revenue,c.customers,p.revenue AS previous_revenue,
                round(c.revenue/nullif(c.customers,0),2) AS per_customer,round((c.revenue/nullif(p.revenue,0)-1)*100,2) AS change_pct
            FROM annual c LEFT JOIN annual p ON p.code=c.code AND p.year=c.year-1 WHERE c.year=$3 ORDER BY c.code`,[`${y-1}-01-01`,`${y+1}-01-01`,y]));
        for(const row of records) {
            if(row.previous_revenue===null||Number(row.previous_revenue)===0||Number(row.customers)<=0)throw new Error('Previous-year total or distinct-customer denominator unavailable; previous data retained');
            delete row.previous_revenue;for(const k of ['revenue','customers','per_customer','change_pct'])row[k]=Number(row[k]);
        }
        return new Bag({rows:recordsBag(records),period:`${y} vs ${y-1}`,count:records.length});
    },
    async readTimeline(grain) {
        if(!['day','month'].includes(grain))throw new Error('Choose day or month');
        const start=performance.now();
        const {summary,records}=await session(async db=>{
            const [summary]=await db.query(`SELECT count(*) AS invoices,sum(total) AS total,min(date) AS first_date,max(date) AS last_date,
                (SELECT count(*) FROM invc.invc_invoice_row) AS lines,
                sum(total)=(SELECT sum(tot_price) FROM invc.invc_invoice_row) AS reconciled FROM invc.invc_invoice`);
            const records=await db.query(`WITH lines AS (SELECT invoice_id,sum(quantity) AS units,count(*) AS line_count FROM invc.invc_invoice_row GROUP BY invoice_id)
                SELECT date_trunc($1,i.date)::date AS period,s.code,s.name AS territory,sum(i.total) AS revenue,count(*) AS invoices,
                count(DISTINCT i.customer_id) AS customers,sum(l.units) AS units,sum(l.line_count) AS invoice_lines
                FROM invc.invc_invoice i JOIN invc.invc_customer c ON c.id=i.customer_id JOIN invc.invc_state s ON s.code=c.state JOIN lines l ON l.invoice_id=i.id
                GROUP BY date_trunc($1,i.date),s.code,s.name ORDER BY period,s.code`,[grain]);
            return {summary,records};
        });
        const queried=performance.now();const codes=[...new Set(records.map(r=>r.code))].sort();
        for(const r of records){for(const k of ['revenue','invoices','customers','units','invoice_lines'])r[k]=Number(r[k]);r.rank=codes.indexOf(r.code);r.period=new Date(Date.UTC(r.period.getFullYear(),r.period.getMonth(),r.period.getDate()));}
        if(!summary.reconciled||records.reduce((n,r)=>n+r.invoices,0)!==Number(summary.invoices)||records.reduce((n,r)=>n+r.invoice_lines,0)!==Number(summary.lines)||Math.abs(records.reduce((n,r)=>n+r.revenue,0)-Number(summary.total))>0.005)throw new Error('Timeline totals do not reconcile with all source invoices and lines');
        return new Bag({rows:recordsBag(records),count:records.length,grain,source_invoices:Number(summary.invoices),source_lines:Number(summary.lines),first_date:summary.first_date,last_date:summary.last_date,total:Number(summary.total),query_ms:queried-start,prepare_ms:performance.now()-queried});
    },
    async readGeography(state,year) {
        if(state!==''&&!(state in states))throw new Error('Unknown Australian State');
        if(!['2022','2023','2024','2025'].includes(year))throw new Error('Choose a year from 2022 to 2025');
        const y=Number(year);
        const records=await session(db=>db.query(`SELECT c.state,c.suburb,sum(i.total) AS revenue,count(*) AS invoices,count(DISTINCT c.id) AS customers
            FROM invc.invc_invoice i JOIN invc.invc_customer c ON c.id=i.customer_id
            WHERE i.date >= $1::date AND i.date < $2::date AND ($3='' OR c.state=$3)
            GROUP BY c.state,c.suburb ORDER BY c.state,c.suburb`,[`${y}-01-01`,`${y+1}-01-01`,state]));
        if(records.some(r=>!(r.state in states)))throw new Error('Invoice references an unknown State');
        let geo=codedGeoJSON();
        if(state){if(!geographyCache.has(state)){const source=await loadJSON(`sal/${state}.geojson`);geographyCache.set(state,{type:'FeatureCollection',features:source.features.filter(f=>f.geometry!==null).map(f=>({...f,properties:{...f.properties,name:f.properties.sal_name_2021}}))});}geo=geographyCache.get(state);}
        const names=new Map();if(state)for(const f of geo.features){const name=f.properties.sal_name_2021;const ending=` (${suffix[state]})`;const base=name.endsWith(ending)?name.slice(0,-ending.length):name;names.set(base,[...(names.get(base)??[]),name]);}
        const totals=new Map(),unmatched=[];
        for(const record of records){const matches=state?(names.get(record.suburb)??[]):[record.state];const matched=matches.length===1;
            const key=matched?matches[0]:`unmatched-${unmatched.length}`;if(!matched)unmatched.push(record);
            const row=totals.get(key)??{code:key,territory:(state?record.suburb:states[record.state])||'(missing locality)',map_label:state?'':states[record.state],revenue:0,invoices:0,customers:0,matched:matched?'Yes':'No'};
            for(const k of ['revenue','invoices','customers'])row[k]+=Number(record[k]);totals.set(key,row);
        }
        for(const row of totals.values())row.per_customer=row.revenue/row.customers;
        const result = new Bag({rows:recordsBag([...totals.values()]),state,title:state?states[state]:'Australia',year,count:totals.size,boundaries:geo.features.length,unmatched:unmatched.length,unmatched_customers:unmatched.reduce((n,r)=>n+Number(r.customers),0),unmatched_revenue:unmatched.reduce((n,r)=>n+Number(r.revenue),0),total:records.reduce((n,r)=>n+Number(r.revenue),0)});
        // GeoJSON remains one JSON value, not millions of reactive coordinate nodes.
        result.setItem('geoJSON',geo);
        return result;
    }
};

export async function openCachedSelection() {
    const source=(await readFile(new URL('./invoice_model.tytx',import.meta.url),'utf8')).trim();
    const adapter=await openNodePostgres({host:process.env.PGHOST,database:process.env.PGDATABASE,
        options:'-c statement_timeout=120000'},{readOnly:false});
    return {adapter,queries:SqlBuilder.fromTytx(source).queries(adapter)};
}
