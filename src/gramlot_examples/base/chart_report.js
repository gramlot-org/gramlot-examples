import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import {Bag} from '@gramlot/gramlot/page';

export function chartReportClass(Base) {
    class ChartReportPage extends Base {
        static rowMode = 'attributes';
        main(root) {
            const pane = root.main({max_width:'1300px',margin:'24px auto',padding:'20px'});
            const nav = pane.nav({display:'flex',gap:'20px'});
            for (const [href,label] of [['attributes','Attributes fixture'],['values','Values fixture']]) nav.a(label,{href});
            pane.h1(this.constructor.title);
            pane.p('One server result, one grid and two independently configured charts. Reload replaces the data without rebuilding the components.');
            const rows = new Bag();
            pane.dataSetter({destination_path:'report',value:new Bag({rows,period:'Not loaded',count:0})});
            pane.dataSetter({destination_path:'reload',value:0}); pane.dataSetter({destination_path:'loading',value:false}); pane.dataSetter({destination_path:'error',value:''});
            const bar=pane.div({display:'flex',align_items:'center',gap:'12px',margin_bottom:'12px'});
            const year=bar.select({value:'^year',default:'2025',lbl:'Year',lbl_position:'L',id:'report-year',disabled:'^loading'});
            for(const [value,label] of [['2025','2025'],['2024','2024'],['2023','2023'],['2030','2030 — empty result'],['2022','2022 — unavailable comparison']]) year.option(label,{value});
            bar.button('Reload from server',{id:'reload-report',disabled:'^loading',action:"this.SET('reload',this.GET('reload')+1)"});
            bar.span('^report.period',{id:'loaded-period'});bar.span('^report.count',{mask:'Territories: {}',id:'loaded-count'});
            bar.span('Loading…',{display:'^loading:={} ? "inline" : "none"',role:'status'});
            pane.div('^error',{id:'report-error',role:'alert',color:'var(--gramlot-danger,#bd3344)'});
            const frame=pane.frameGrid({storepath:'report.rows',rowMode:this.constructor.rowMode,searchOn:true,height:'240px',grid_id:'report-grid'});
            frame.grid.setAttr({nodeId:'reportGrid'});
            const columns=frame.grid.struct();
            for(const [field,name,width,dtype] of [['territory','Territory','28%','T'],['code','Code','8%','T'],['revenue','Billed','20%','N'],['customers','Customers','12%','L'],['per_customer','Per customer','18%','N'],['change_pct','Annual change %','14%','N']]) columns.column({field,name,width,dtype,...(dtype==='N'?{format:'0.00'}:{})});
            const charts=pane.div({display:'grid',grid_template_columns:'repeat(auto-fit,minmax(420px,1fr))',gap:'16px',margin_top:'18px'});
            for(const [key,kind,measure] of [['map','map','per_customer'],['bars','bar','revenue']]) {
                const box=charts.section({min_width:0});box.h2(key==='map'?'Territory comparison':'Selected values',{font_size:'18px'});
                const config=new Bag({chartType:kind,captionField:key==='map'?'territory':'code',mapValueField:measure,mapLabelField:'code'});
                config.setItem('geoJSON',this.geojson);
                for(const [field,caption,color] of [['revenue','Billed total','#5470c6'],['customers','Distinct customers','#3ba272'],['per_customer','Billed per customer','#9a60b4'],['change_pct','Annual change (%)','#ee6666']]) config.setItem(`seriesOptions.${field}`,new Bag({caption,selected:field===measure,color,axis:'left'}));
                pane.dataSetter({destination_path:`${key}.config`,value:config});
                box.chartPane({storepath:'report.rows',configpath:`${key}.config`,rowMode:this.constructor.rowMode,gridId:'reportGrid',id:`${key}-pane`,height:'420px'});
            }
            pane.p('Filtering the grid filters both charts. An empty result preserves configuration; a failed request preserves the last successful result. The displayed period always belongs to the loaded data.');
            pane.dataRpc({method:'load_report',result_path:'report',year:'=year',reload:'^reload',_onBuilt:true,
                _onCalling:"this.SET('loading',true);this.SET('error','')",_onResult:"this.SET('loading',false)",_onError:"this.SET('loading',false);this.SET('error',error.message)"});
        }
        async load_report({year}) { return this.provider.read(year); }
    }
    ChartReportPage.registerEndpoint('load_report');
    return ChartReportPage;
}

export const ChartReportPage = chartReportClass(GalleryPage);

export class FixtureChartReport {
    constructor(rowMode) {this.rowMode=rowMode;}
    read(year) {
        if(!['2022','2023','2024','2025','2030'].includes(year)) throw new Error('Unknown fixture year');
        if(year==='2022') throw new Error('Previous-year comparison unavailable; previous data retained');
        const rows=new Bag();
        if(year!=='2030') for(const [i,[territory,code]] of [['Alpha','A'],['Beta','B']].entries()) {
            const revenue=(Number(year)-2020)*(i+1)*100;
            const record={territory,code,revenue,customers:10+i,per_customer:revenue/(10+i),change_pct:(i?-1:1)*5};
            if(year==='2023'){delete record.per_customer;record.units=(i+1)*25;}
            rows.setItem(`r${i}`,this.rowMode==='values'?new Bag(record):null,this.rowMode==='attributes'?record:{});
        }
        return new Bag({rows,period:`${year} vs ${Number(year)-1}`,count:rows.length});
    }
}
export function fixtureGeography() {
    return {type:'FeatureCollection',features:['Alpha','Beta'].map((name,i)=>({type:'Feature',properties:{name},geometry:{type:'Polygon',coordinates:[[[i,0],[i+.9,0],[i+.9,1],[i,1],[i,0]]]}}))};
}
