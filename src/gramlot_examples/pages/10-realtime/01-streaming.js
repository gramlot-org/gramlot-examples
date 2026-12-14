import {GalleryPage} from '@gramlot/gramlot-examples/gallery';


export class Page extends GalleryPage {
    static title = 'Streaming sine waves';
    main(root) {
        const main_content = root.main({datapath:'stream', max_width:'1400px', margin:'20px auto', padding:'16px'});
        main_content.h1('Sine waves in streaming');
        main_content.p('600 samples per curve. Change the update rate, pause, or compare engines using the chart settings.');
        const bar = main_content.menu({presentation:'bar'});
        const rate = bar.menuline({group:true}).select({value:'^.rate', default:'30', lbl:'Updates / second', lbl_position:'L', id:'stream-rate', width:'80px'});
        for (const hz of [2, 10, 30, 60]) rate.option(String(hz), {value:String(hz)});
        bar.menuline({caption:'Pause / resume', id:'stream-toggle', action:"this.SET('.running',!this.GET('.running'))"});
        bar.menuline({caption:'Reset', id:'stream-reset', action:'reset'});
        const readings = bar.menuline({group:true});
        readings.span('^.measuredRate', {mask:'Observed updates/s: {}', id:'stream-observed'});
        readings.span('^.sample', {mask:'New samples: {}', id:'stream-samples'});
        main_content.chartPane({storepath:'.rows', configpath:'.config', rowMode:'attributes', id:'stream-pane', height:'600px'});
        main_content.dataFormula({result_path:'.interval', formula:'running ? 1 / Number(rate) : 0', running:'^.running', rate:'^.rate', _init:true});
        main_content.dataController({func:'restartMeasurement', rate:'^.rate', running:'^.running'});
        main_content.dataController({func:'tick', _timing:'^.interval'});
        main_content.p('Samples are simulated in the browser and delivered through the normal CollectionStore. The observed rate measures timer updates, not rendered frames. No WebSocket or special streaming buffer is used.');
        main_content.p('Pause to inspect and zoom. Resuming follows the newest data; changing the rate keeps the last 600 samples.');
    }
}
