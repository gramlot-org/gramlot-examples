import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelPage} from '@gramlot/gramlot-js-server/db/asqueel';
import {Bag} from '@gramlot/gramlot/page';
export class Page extends galleryPageClass(AsqueelPage) {
    get provider() {return this.application.invoices.reports;}
    get geojson() {return this.application.invoices.codedGeoJSON();}

    static title='Australian sales · States and suburbs';
    main(root) {
        const pane=root.main({max_width:'1400px',margin:'16px auto',padding:'16px'});
        pane.h1(this.constructor.title);
        pane.p('Click a State to explore its suburbs. Use Australia to return. The year, measure and grid filter remain unchanged.');
        pane.dataSetter({destination_path:'sales',value:new Bag({rows:new Bag(),title:'Australia',state:'',count:0,unmatched:0,boundaries:0})});
        pane.dataSetter({destination_path:'state',value:''});
        pane.dataSetter({destination_path:'loading',value:false});
        pane.dataSetter({destination_path:'error',value:''});
        const bar = pane.menu({presentation: "bar", aria_label: "Map navigation"});
        bar.menuline({caption: 'Australia', id:'geo-home',disabled:'^loading',action:"this.SET('state','')"});
        bar.menuline({group: true}).span('›',{display:"^state:={} ? '' : 'none'"});
        bar.menuline({group: true}).strong('^sales.title',{id:'geo-title',display:"^state:={} ? '' : 'none'"});
        bar.spacer({flex: 1});
        bar.menuline({group: true}).filteringSelect({id:'geo-year',value:'^year',default:'2025',lbl:'Year',lbl_position:'L',disabled:'^loading',width:'100px',
            values: "2022,2023,2024,2025"});
        bar.menuline({group: true}).span('Loading…',{display:"^loading:={} ? '' : 'none'"});
        pane.div('^error',{id:'geo-error',role:'alert'});
        const stats=pane.div({display:'flex',flex_wrap:'wrap',gap:'16px',font_size:'12px',margin_bottom:'8px'});
        stats.span('^sales.boundaries',{mask:'Boundaries: {}'});
        stats.span('^sales.count',{mask:'Sales areas: {}'});
        stats.span('^sales.unmatched',{mask:'Unmatched localities: {}',id:'geo-unmatched'});
        stats.span('^sales.unmatched_customers',{mask:'Customers outside matched areas: {}'});
        pane.p('Unmatched localities remain in the table and totals; they are not assigned to a different area. Grey areas have no matched sales. Labels show values where space permits; hover for exact values and zoom to inspect dense urban areas. Chart settings also offers 3D bars on map with a configurable baseline. Search uses the same filter at both levels.',{font_size:'12px'});
        const frame=pane.frameGrid({storepath:'sales.rows',rowMode:'attributes',searchOn:true,height:'180px',grid_id:'geography-grid'});
        frame.grid.setAttr({nodeId:'geographyGrid'});
        const columns=frame.grid.struct();
        for(const [field,name,width,dtype] of [['territory','Territory / suburb','36%','T'],['revenue','Revenue','23%','N'],['invoices','Invoices','13%','L'],['customers','Customers','13%','L'],['matched','Mapped','15%','T']]) columns.column({field,name,width,dtype,...(dtype==='N'?{format:'0.00'}:{})});
        const config=new Bag({chartType:'map',captionField:'code',mapLabelField:'territory',mapLabelMode:'nameValue',mapValueField:'revenue'});config.setItem('geoJSON',this.geojson);
        for(const [field,caption,color] of [['revenue','Revenue','#5470c6'],['invoices','Invoices','#ee6666'],['customers','Customers','#3ba272'],['per_customer','Revenue per customer','#9a60b4']]) config.setItem(`seriesOptions.${field}`,new Bag({caption,selected:field==='revenue',color,axis:'left'}));
        pane.dataSetter({destination_path:'mapChart',value:config});
        pane.chartPane({storepath:'sales.rows',configpath:'mapChart',gridId:'geographyGrid',id:'geography-pane',height:'620px'});
        pane.p('Locality boundaries: Australian Bureau of Statistics, ASGS Edition 3, SAL 2021. Simplified for display; statistical approximations, not legal boundaries.',{font_size:'11px'});
        pane.a('ABS boundary source',{href:'https://geo.abs.gov.au/arcgis/rest/services/ASGS2021/SAL/MapServer',target:'_blank'});
        pane.dataController("if(territory && !this.GET('state') && !this.GET('loading'))this.SET('state',territory);",{territory:'^mapChart.selectedTerritory'});
        pane.dataRpc({method:'load_geography',result_path:'sales',state:'^state',year:'^year',_onBuilt:true,
            _onCalling:"this.SET('loading',true);this.SET('error','');this.SET('mapChart.selectedTerritory','')",
            _onResult:"this.SET('mapChart.geoJSON',this.GET('sales.geoJSON'));this.SET('loading',false)",_onError:"this.SET('loading',false);this.SET('error',error.message)"});
    }
    async load_geography({state,year}) {return this.provider.readGeography(state,year);}
}
Page.registerEndpoint('load_geography');
