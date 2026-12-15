import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import {Bag} from '@gramlot/gramlot/page';
export class Page extends GalleryPage {
    static title='Temporal snapshots · shared chart configurator';
    main(root) {
        const pane=root.main({max_width:'1200px',margin:'20px auto',padding:'16px'});
        pane.h1('Monthly sales snapshots');
        pane.p('Move the slider or press Play / Pause. Each frame shows the prepared rows for one month; the chart does not aggregate them.');
        const rows=new Bag();
        for(let month=1;month<=12;month++) for(const [rank,region] of ['North','South','East','West'].entries()) rows.setItem(`m${month}_${rank}`,null,{period:new Date(2026,month-1,15),region,rank,revenue:1000+rank*350+month*(90+rank*30),margin:180+rank*50+month*20});
        const config=new Bag({engine:'echarts',chartType:'bar',captionField:'region',timeField:'period',timeStep:'month',timeSpeed:0.5});
        for(const field of ['revenue','margin','rank']) config.setItem(`seriesOptions.${field}`,new Bag({selected:field==='revenue'}));
        pane.dataSetter({destination_path:'sales.rows',value:rows});pane.dataSetter({destination_path:'sales.chart',value:config});
        pane.chartPane({storepath:'sales.rows',configpath:'sales.chart',id:'temporal-pane',height:'550px'});
        pane.p('Use Chart settings to choose the date field and period. Off restores all rows. For uPlot select Lines and Rank as the category field; its numeric-X requirement remains unchanged.');
    }
}
