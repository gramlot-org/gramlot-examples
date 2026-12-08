import {PageStore as BasePageStore, Bag} from '@gramlot/gramlot/page';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';
import {SystemSampler, initialControl} from '../../system_sampler.js';

export class Page extends GalleryPage {
    main(root) {
        const n1 = root.main({datapath: 'monitor', class: 'system-monitor', padding: '12px 20px',
            display: 'flex', flex_direction: 'column'});
        n1.dataSetter({"destination_path": ".metrics", "value": {"interfaces": {}, "cores": {}, "processes": {}, "cpu_history": {}, "memory_history": {}, "disk_history": {}, "network_history": {}, "memory_usage": {}, "swap_usage": {}, "disk_usage": {}, "process_memory": {}}});
        n1.dataBinder({"destination_path": ".control", "server_path": "control"});
        n1.dataBinder({"destination_path": ".metrics", "server_path": "metrics"});
        n1.dataBinder({"destination_path": ".error", "server_path": "error"});
        n1.h2("System monitor", {"margin": "0 0 8px"});
        const n7 = n1.menu({"presentation": "bar", "label": "Sampling controls", "icon_size": 20, "labelPosition": "tooltip", "padding": "4px 8px", "background": "var(--gramlot-surface-subtle)"});
        n7.menuline({"caption": "Play", "tooltip": "Play sampling", "icon": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill%3D%22%237c899c%22%20d%3D%22M7%204v16l14-8z%22%2F%3E%3C%2Fsvg%3E", "disabled": "^.control.running", "action": "this.SET('.control.running', true)"});
        n7.menuline({"caption": "Stop", "tooltip": "Stop sampling", "icon": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill%3D%22%237c899c%22%20d%3D%22M5%205h14v14H5z%22%2F%3E%3C%2Fsvg%3E", "disabled": "^.control.running:={} === false", "action": "this.SET('.control.running', false)"});
        const n10 = n7.menuline({"group": true, "gap": "8px"});
        n10.span("Tick every", {});
        const n12 = n10.select({"value": "^.control.interval", "width": "80px", "label": "Sampling interval"});
        n12.option("0.1 s", {"value": "0.1"});
        n12.option("0.25 s", {"value": "0.25"});
        n12.option("0.5 s", {"value": "0.5"});
        n12.option("1 s", {"value": "1"});
        n10.span("History", {});
        const n18 = n10.select({"value": "^.control.window", "width": "110px", "label": "History duration"});
        n18.option("1 minute", {"value": "60"});
        n18.option("5 minutes", {"value": "300"});
        n18.option("15 minutes", {"value": "900"});
        const n22 = n7.menuline({"caption": "Add panel", "labelPosition": "after"});
        const n23 = n22.menu({});
        n23.menuline({"caption": "CPU cores", "checked": "^.control.panels.cores", "action": "this.SET('.control.panels.cores', true)"});
        n23.menuline({"caption": "Memory", "checked": "^.control.panels.memory", "action": "this.SET('.control.panels.memory', true)"});
        n23.menuline({"caption": "Processes", "checked": "^.control.panels.processes", "action": "this.SET('.control.panels.processes', true)"});
        n23.menuline({"caption": "Network activity", "checked": "^.control.panels.network", "action": "this.SET('.control.panels.network', true)"});
        n23.menuline({"caption": "CPU history", "checked": "^.control.panels.cpu", "action": "this.SET('.control.panels.cpu', true)"});
        n23.menuline({"caption": "Disk activity", "checked": "^.control.panels.disk", "action": "this.SET('.control.panels.disk', true)"});
        n23.menuline({"caption": "Disk capacity", "checked": "^.control.panels.capacity", "action": "this.SET('.control.panels.capacity', true)"});
        n23.menuline({"caption": "Interfaces", "checked": "^.control.panels.interfaces", "action": "this.SET('.control.panels.interfaces', true)"});
        n23.menuline({"caption": "Memory history", "checked": "^.control.panels.memory_history", "action": "this.SET('.control.panels.memory_history', true)"});
        n23.menuline({"caption": "Process memory", "checked": "^.control.panels.process_memory", "action": "this.SET('.control.panels.process_memory', true)"});
        n7.spacer({"flex": 1});
        const n35 = n7.menuline({"group": true, "gap": "8px"});
        n35.span("^.metrics.samples", {"mask": "Readings: {}", "id": "monitor-samples"});
        n35.span("^.metrics.collection_ms", {"mask": "Collection: {} ms"});
        n35.span("^.metrics.updated", {});
        n1.div("^.error", {"role": "alert"});
        n1.p("Move, resize or maximize panels. Reopen them from Add panel.", {"margin": "8px 0"});
        const workspace = n1.div({id: 'monitor-workspace', flex: 1, min_height: 0});
        const n41 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-cores", "title": "CPU cores", "open": "^.control.panels.cores", "left": "0px", "top": "0px", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n42 = n41.frame;
        const n43 = n42.center;
        n43.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        n43.dataSetter({"destination_path": ".options.cores", "value": {"active": {"selected": true, "caption": "Active", "color": "#5470c6", "axis": "left"}, "idle": {"selected": true, "caption": "Idle", "color": "#dce3ed", "axis": "left"}}});
        n43.chartView({"id": "monitor-cores", "engine": "echarts", "chartType": "stackedBar", "captionField": "core", "storepath": ".metrics.cores", "rowMode": "attributes", "seriesOptions": "^.options.cores", "valueFields": "active,idle", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n46 = n42.bottom;
        n46.div("^.metrics.cpu_text", {"padding": "4px 8px", "mask": "Total CPU: {} · logical cores · active + idle = 100%"});
        const n48 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-memory", "title": "Memory", "open": "^.control.panels.memory", "left": "calc(50% + 5px)", "top": "0px", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n49 = n48.frame;
        const n50 = n49.center;
        n50.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        const n51 = n50.div({"display": "flex", "flex": 1, "min_height": 0});
        const n52 = n51.div({"flex": 1, "min_width": 0});
        n52.dataSetter({"destination_path": ".options.memory_usage", "value": {"gib": {"selected": true, "caption": "GiB", "color": "#3ba272", "axis": "left"}}});
        n52.chartView({"id": "monitor-memory_usage", "engine": "echarts", "chartType": "donut", "captionField": "kind", "storepath": ".metrics.memory_usage", "rowMode": "attributes", "seriesOptions": "^.options.memory_usage", "valueFields": "gib", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n55 = n51.div({"flex": 1, "min_width": 0});
        n55.dataSetter({"destination_path": ".options.swap_usage", "value": {"gib": {"selected": true, "caption": "GiB", "color": "#ee6666", "axis": "left"}}});
        n55.chartView({"id": "monitor-swap_usage", "engine": "echarts", "chartType": "donut", "captionField": "kind", "storepath": ".metrics.swap_usage", "rowMode": "attributes", "seriesOptions": "^.options.swap_usage", "valueFields": "gib", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n58 = n49.top;
        n58.div("RAM / Swap", {"padding": "4px 8px"});
        const n60 = n49.bottom;
        const n61 = n60.div({"display": "flex", "gap": "16px", "padding": "4px 8px"});
        n61.span("^.metrics.ram_text", {"mask": "RAM: {}"});
        n61.span("^.metrics.swap_text", {"mask": "Swap: {}"});
        const n64 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-processes", "title": "Processes", "open": "^.control.panels.processes", "left": "0px", "top": "calc(50% + 5px)", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n65 = n64.frame;
        const n66 = n65.center;
        n66.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        const n67 = n66.frameGrid({"storepath": ".metrics.processes", "rowMode": "attributes", "searchOn": true, "flex": 1, "min_height": 0, "min_width": 0});
        const n68 = n67.grid;
        n68.setAttr({"id": "monitor-processes-grid", "columnFilters": true});
        const n69 = n68.struct({});
        n69.column({"field": "pid","name": "PID", "width": "12%", "dtype": "L"});
        n69.column({"field": "name","name": "Process", "width": "36%", "dtype": "T"});
        n69.column({"field": "cpu","name": "CPU %", "width": "16%", "dtype": "N", "format": "0.00"});
        n69.column({"field": "memory_mib","name": "RAM MiB", "width": "18%", "dtype": "N", "format": "0.00"});
        n69.column({"field": "state","name": "State", "width": "18%", "dtype": "T"});
        const n75 = n65.bottom;
        n75.div("^.metrics.process_status", {"padding": "4px 8px"});
        const n77 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-network", "title": "Network activity", "open": "^.control.panels.network", "left": "calc(50% + 5px)", "top": "calc(50% + 5px)", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n78 = n77.frame;
        const n79 = n78.center;
        n79.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        n79.dataSetter({"destination_path": ".options.network_history", "value": {"download_kib": {"selected": true, "caption": "Received KiB/s", "color": "#5470c6", "axis": "left"}, "upload_kib": {"selected": true, "caption": "Sent KiB/s", "color": "#ee6666", "axis": "left"}}});
        n79.chartView({"id": "monitor-network_history", "engine": "uplot", "chartType": "line", "captionField": "seconds", "storepath": ".metrics.network_history", "rowMode": "attributes", "seriesOptions": "^.options.network_history", "valueFields": "download_kib,upload_kib", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n82 = n78.bottom;
        n82.div("All interfaces, including loopback. Rates per second.", {"padding": "4px 8px"});
        const n84 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-cpu", "title": "CPU history", "open": "^.control.panels.cpu", "left": "0px", "top": "0px", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n85 = n84.frame;
        const n86 = n85.center;
        n86.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        n86.dataSetter({"destination_path": ".options.cpu_history", "value": {"cpu": {"selected": true, "caption": "CPU %", "color": "#5470c6", "axis": "left"}}});
        n86.chartView({"id": "monitor-cpu_history", "engine": "uplot", "chartType": "line", "captionField": "seconds", "storepath": ".metrics.cpu_history", "rowMode": "attributes", "seriesOptions": "^.options.cpu_history", "valueFields": "cpu", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n89 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-disk", "title": "Disk activity", "open": "^.control.panels.disk", "left": "calc(50% + 5px)", "top": "0px", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n90 = n89.frame;
        const n91 = n90.center;
        n91.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        n91.dataSetter({"destination_path": ".options.disk_history", "value": {"read_mib": {"selected": true, "caption": "Read MiB/s", "color": "#5470c6", "axis": "left"}, "write_mib": {"selected": true, "caption": "Write MiB/s", "color": "#ee6666", "axis": "left"}}});
        n91.chartView({"id": "monitor-disk_history", "engine": "uplot", "chartType": "line", "captionField": "seconds", "storepath": ".metrics.disk_history", "rowMode": "attributes", "seriesOptions": "^.options.disk_history", "valueFields": "read_mib,write_mib", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n94 = n90.bottom;
        n94.div("^.metrics.disk_status", {"padding": "4px 8px"});
        const n96 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-capacity", "title": "Disk capacity", "open": "^.control.panels.capacity", "left": "0px", "top": "calc(50% + 5px)", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n97 = n96.frame;
        const n98 = n97.center;
        n98.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        n98.dataSetter({"destination_path": ".options.disk_usage", "value": {"used": {"selected": true, "caption": "Used GiB", "color": "#5470c6", "axis": "left"}, "free": {"selected": true, "caption": "Free GiB", "color": "#dce3ed", "axis": "left"}}});
        n98.chartView({"id": "monitor-disk_usage", "engine": "echarts", "chartType": "stackedBar", "captionField": "mount", "storepath": ".metrics.disk_usage", "rowMode": "attributes", "seriesOptions": "^.options.disk_usage", "valueFields": "used,free", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n101 = n97.bottom;
        n101.div("Per mount point. Shared volumes are not summed.", {"padding": "4px 8px"});
        const n103 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-interfaces", "title": "Interfaces", "open": "^.control.panels.interfaces", "left": "calc(50% + 5px)", "top": "calc(50% + 5px)", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n104 = n103.frame;
        const n105 = n104.center;
        n105.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        const n106 = n105.frameGrid({"storepath": ".metrics.interfaces", "rowMode": "attributes", "searchOn": true, "flex": 1, "min_height": 0, "min_width": 0});
        const n107 = n106.grid;
        n107.setAttr({"id": "monitor-interfaces-grid", "columnFilters": true});
        const n108 = n107.struct({});
        n108.column({"field": "interface","name": "Interface", "width": "20%", "dtype": "T"});
        n108.column({"field": "download_kib","name": "In KiB/s", "width": "20%", "dtype": "N", "format": "0.00"});
        n108.column({"field": "upload_kib","name": "Out KiB/s", "width": "20%", "dtype": "N", "format": "0.00"});
        n108.column({"field": "packets_received","name": "Packets in/s", "width": "20%", "dtype": "N", "format": "0.00"});
        n108.column({"field": "packets_sent","name": "Packets out/s", "width": "20%", "dtype": "N", "format": "0.00"});
        const n114 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-memory_history", "title": "Memory history", "open": "^.control.panels.memory_history", "left": "0px", "top": "0px", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n115 = n114.frame;
        const n116 = n115.center;
        n116.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        n116.dataSetter({"destination_path": ".options.memory_history", "value": {"ram": {"selected": true, "caption": "RAM %", "color": "#3ba272", "axis": "left"}, "swap": {"selected": true, "caption": "Swap %", "color": "#ee6666", "axis": "left"}}});
        n116.chartView({"id": "monitor-memory_history", "engine": "uplot", "chartType": "line", "captionField": "seconds", "storepath": ".metrics.memory_history", "rowMode": "attributes", "seriesOptions": "^.options.memory_history", "valueFields": "ram,swap", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n119 = workspace.floatingPane({constrainTo: workspace, "id": "monitor-window-process_memory", "title": "Process memory", "open": "^.control.panels.process_memory", "left": "calc(50% + 5px)", "top": "0px", "width": "calc(50% - 5px)", "height": "calc(50% - 5px)", "movable": true, "resizable": true, "maximizable": true, "collapsible": true});
        const n120 = n119.frame;
        const n121 = n120.center;
        n121.setAttr({"display": "flex", "flex_direction": "column", "min_height": 0, "min_width": 0, "overflow": "hidden"});
        n121.dataSetter({"destination_path": ".options.process_memory", "value": {"memory_mib": {"selected": true, "caption": "Resident memory MiB", "color": "#3ba272", "axis": "left"}}});
        n121.chartView({"id": "monitor-process_memory", "engine": "echarts", "chartType": "horizontalBar", "captionField": "process", "storepath": ".metrics.process_memory", "rowMode": "attributes", "seriesOptions": "^.options.process_memory", "valueFields": "memory_mib", "flex": 1, "min_height": 0, "min_width": 0, "height": "100%"});
        const n124 = n120.top;
        const n125 = n124.menu({"presentation": "bar", "label": "Process memory controls", "padding": "4px 8px"});
        const n126 = n125.menuline({"group": true, "gap": "8px"});
        n126.span("Largest processes", {});
        const n128 = n126.select({"value": "^.control.process_limit", "width": "100px", "label": "Process count"});
        n128.option("10", {"value": "10"});
        n128.option("20", {"value": "20"});
        n128.option("50", {"value": "50"});
        n128.option("All", {"value": "0"});
        const n133 = n120.bottom;
        n133.div("RSS may count shared pages repeatedly. The process grid remains complete.", {"padding": "4px 8px"});
    }
}

export class PageStore extends BasePageStore {
    main(root) {
        this.sampler = new SystemSampler();
        this.data.setItem('control', new Bag(initialControl()));
        this.data.setItem('metrics', new Bag({samples: 0}));
        this.data.setItem('error', '');
        this.timer = setTimeout(() => this.sample(), 100);
    }
    async sample() {
        if (this.closed) return;
        let interval = this.data.getItem('control.interval');
        try {
            if (!['0.1','0.25','0.5','1'].includes(interval)) throw new Error('Invalid sampling interval');
            if (this.data.getItem('control.running')) {
                const result = await this.sampler.sample(this.data.getItem('control'));
                if (this.closed) return;
                if (!this.data.getItem('control.running')) {this.sampler.resetRates(); this.timer=setTimeout(()=>this.sample(),100); return;}
                for (const [key, value] of Object.entries(result)) {
                    const data = Array.isArray(value) ? new Bag() : value;
                    if (Array.isArray(value)) value.forEach((row, i) => data.setItem('r' + i, null, row));
                    this.data.setItem('metrics.' + key, data);
                }
                this.data.setItem('error', '');
            } else this.sampler.resetRates();
        } catch (error) {
            if (this.closed) return;
            this.data.setItem('error', error.message);
            this.data.setItem('control.running', false);
            interval = '1';
        }
        this.timer = setTimeout(() => this.sample(), Number(interval) * 1000);
    }
    close() {clearTimeout(this.timer); super.close();}
}
