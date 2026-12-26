const round = value => Math.round(value * 100) / 100;
const gib = bytes => round(bytes / 2**30);

async function measurements() {
    try {
        return (await import('systeminformation')).default;
    } catch (error) {
        if (!['ERR_MODULE_NOT_FOUND','MODULE_NOT_FOUND'].includes(error.code) ||
            !/['"]systeminformation['"]/.test(error.message)) throw error;
        throw Object.assign(new Error(
            'System monitor needs systeminformation. Install it on the server with npm install systeminformation@latest, then restart the Gallery.',
            {cause:error}), {code:'MONITOR_UNAVAILABLE'});
    }
}

/** Cross-platform measurements. Histories and counter baselines belong to one page. */
export class SystemSampler {
    constructor() {
        this.started = performance.now(); this.previous = {}; this.history = {}; this.samples = 0;
    }
    resetRates() {this.previous = {};}
    async sample(control) {
        const start = performance.now(), seconds = (start-this.started)/1000;
        const window = Number(control.getItem('window')), limit = Number(control.getItem('process_limit'));
        if (![60,300,900].includes(window)||![0,10,20,50].includes(limit)) throw new Error('Invalid history window or process limit');
        const si = this.library ??= await measurements();
        const visible = name => control.getItem('panels.'+name);
        const metrics = {};
        const delta = (key, values) => {
            const previous=this.previous[key];this.previous[key]={seconds,values};
            return values.map((value,i)=>previous && seconds>previous.seconds ? Math.max(0,value-previous.values[i])/(seconds-previous.seconds) : 0);
        };
        const history = (key, values) => {
            const rows=this.history[key]??=[];rows.push({seconds,...values});
            while(rows.length && (rows[0].seconds<seconds-window||rows.length>1801)) rows.shift();
            metrics[key]=rows;
        };
        if (visible('cores')||visible('cpu')) {
            const load=await si.currentLoad();
            metrics.cores=load.cpus.map((cpu,i)=>({core:String(i),active:round(cpu.load),idle:round(100-cpu.load)}));
            metrics.cpu_text=round(load.currentLoad)+'%';history('cpu_history',{cpu:round(load.currentLoad)});
        }
        if (visible('memory')||visible('memory_history')) {
            const mem=await si.mem(), used=mem.total-mem.available;
            metrics.memory_usage=[{kind:'Used',gib:gib(used)},{kind:'Available',gib:gib(mem.available)}];
            metrics.swap_usage=[{kind:'Used',gib:gib(mem.swapused)},{kind:'Free',gib:gib(mem.swapfree)}];
            metrics.ram_text=`${gib(used)} / ${gib(mem.total)} GiB`;
            metrics.swap_text=`${gib(mem.swapused)} / ${gib(mem.swaptotal)} GiB`;
            history('memory_history',{ram:round(100*used/mem.total),swap:mem.swaptotal?round(100*mem.swapused/mem.swaptotal):0});
        }
        if (visible('processes')||visible('process_memory')) {
            const {list}=await si.processes();
            const rows=list.map(p=>({pid:p.pid,name:p.name,state:p.state,cpu:round(p.cpu),memory_mib:round(p.memRss/1024)}));
            rows.sort((a,b)=>b.cpu-a.cpu||a.pid-b.pid);metrics.processes=rows;
            metrics.process_status=`${rows.length} accessible processes on this host`;
            metrics.process_memory=[...rows].sort((a,b)=>b.memory_mib-a.memory_mib).slice(0,limit||rows.length).map(p=>({process:p.name+' ['+p.pid+']',memory_mib:p.memory_mib}));
        }
        if (visible('network')||visible('interfaces')) {
            const interfaces=await si.networkStats('*');
            metrics.interfaces=interfaces.map(n=>{
                const rate=delta('net'+n.iface,[n.rx_bytes,n.tx_bytes]);
                return {interface:n.iface,download_kib:round(rate[0]/1024),upload_kib:round(rate[1]/1024),packets_received:null,packets_sent:null};
            });
            history('network_history',{download_kib:round(metrics.interfaces.reduce((s,n)=>s+n.download_kib,0)),upload_kib:round(metrics.interfaces.reduce((s,n)=>s+n.upload_kib,0))});
        }
        if (visible('disk')) {
            // systeminformation does not expose filesystem byte counters on Windows.
            const stats=process.platform==='win32'?null:await si.fsStats();
            if (stats && stats.rx>=0 && stats.wx>=0) {
                const rate=delta('disk',[stats.rx,stats.wx]);
                history('disk_history',{read_mib:round(rate[0]/2**20),write_mib:round(rate[1]/2**20)});
                metrics.disk_status='Filesystem byte counters supplied by systeminformation.';
            } else {
                metrics.disk_history=[];
                metrics.disk_status='Disk throughput is unavailable on this platform; capacity remains available.';
            }
        }
        if (visible('capacity')) {
            metrics.disk_usage=(await si.fsSize()).map(s=>({mount:s.mount,used:gib(s.used),free:gib(s.available)}));
        }
        metrics.samples=++this.samples;metrics.collection_ms=round(performance.now()-start);
        metrics.updated=new Date().toISOString().slice(11,19)+' UTC';
        return metrics;
    }
}
