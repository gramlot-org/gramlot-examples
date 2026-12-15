import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelPage} from '@gramlot/gramlot-js-server/db/asqueel';
import {Bag} from '@gramlot/gramlot/page';
export class Page extends galleryPageClass(AsqueelPage) {
    get provider() {return this.application.invoices.reports;}

    static title='Australian sales · temporal snapshots';
    main(root) {
        const pane=root.main({max_width:'1400px',margin:'20px auto',padding:'16px'});
        pane.h1(this.constructor.title);
        pane.p('Complete read-only invoice data, prepared by period and territory on the server. Search the grid to filter the chart. Revenue and invoice count use separate fixed axes.');
        pane.dataSetter({destination_path:'sales',value:new Bag({rows:new Bag(),count:0,source_lines:0,source_invoices:0})});
        pane.dataSetter({destination_path:'reload',value:0});
        pane.dataSetter({destination_path:'loading',value:false});
        pane.dataSetter({destination_path:'error',value:''});
        const bar = pane.menu({presentation: "bar", aria_label: "Sales timeline"});
        bar.menuline({group: true}).filteringSelect({id:'sales-grain',value:'^grain',default:'month',lbl:'Prepared data',lbl_position:'L',disabled:'^loading',width:'200px',flex_shrink:'0',
            values: "month:Monthly totals,day:Daily totals"});
        bar.menuline({caption: 'Reload data', id:'sales-reload',disabled:'^loading',action:"this.SET('reload',this.GET('reload')+1)"});
        bar.menuline({group: true}).span('Loading…',{display:'^loading:={} ? "inline" : "none"'});
        pane.div('^error',{id:'sales-error',role:'alert'});
        const counts=pane.div({display:'flex',gap:'16px',margin:'10px 0'});
        for(const [key,mask] of [['source_lines','Invoice lines: {}'],['source_invoices','Invoices: {}'],['count','Chart store rows: {}']]) counts.span(`^sales.${key}`,{mask,id:`sales-${key}`});
        const frame=pane.frameGrid({storepath:'sales.rows',rowMode:'attributes',searchOn:true,height:'230px',grid_id:'sales-grid'});
        frame.grid.setAttr({nodeId:'salesGrid'});
        const columns=frame.grid.struct();
        for(const [field,name,width,dtype] of [['period','Period','14%','D'],['territory','Territory','26%','T'],['revenue','Billed total','18%','N'],['invoices','Invoices','12%','L'],['units','Units','16%','L'],['customers','Customers per period','14%','L']]) columns.column({field,name,width,dtype});
        const config=new Bag({chartType:'bar',captionField:'code',timeField:'period',timeStep:'month',timeSpeed:0.5});
        for(const [field,color,axis,selected] of [['revenue','#5470c6','left',true],['invoices','#ee6666','right',true],['units','#3ba272','right',false],['customers','#9a60b4','right',false],['rank','#73c0de','left',false],['invoice_lines','#fac858','right',false]]) config.setItem(`seriesOptions.${field}`,new Bag({selected,color,axis}));
        pane.dataSetter({destination_path:'salesChart',value:config});
        pane.chartPane({storepath:'sales.rows',configpath:'salesChart',gridId:'salesGrid',id:'sales-pane',height:'520px'});
        pane.p('Daily/monthly selects server-prepared totals. Temporal Period only selects snapshots; it never aggregates them. For uPlot choose Lines and Rank as the category field. Customer counts are distinct within each period and territory, not additive across periods.');
        pane.dataRpc({method:'load_sales',result_path:'sales',grain:'^grain',reload:'^reload',_onBuilt:true,
            _onCalling:"this.SET('loading',true);this.SET('error','')",_onResult:"this.SET('salesChart.timeStep',this.GET('sales.grain'));this.SET('loading',false)",_onError:"this.SET('loading',false);this.SET('error',error.message)"});
    }
    async load_sales({grain}) {return this.provider.readTimeline(grain);}
}
Page.registerEndpoint('load_sales');
