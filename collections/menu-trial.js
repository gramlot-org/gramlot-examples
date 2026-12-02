import {defineCollection} from '@gramlot/gramlot/components';

export default defineCollection({name:'menu-trial', components:[], registerCommands(gramlot) {
    const commands = gramlot.commands.registerGroup('documenti', {author:'Gramlot examples'});
    for (const [name, label, icon] of [
        ['save', 'Save', 'save'],
        ['undo', 'Undo', 'undo'],
        ['toggleDetails', 'Details', 'panel-right'],
        ['export', 'Export', 'export'],
    ]) commands.register(name, {label, icon, publish:name});
    const grid = gramlot.commands.registerGroup('gridExample', {author:'Gramlot examples'});
    grid.register('updateFirst', {label:'Update first price', icon:'refresh', publish:'updateFirst'});
    grid.register('removeLast', {label:'Remove last row', icon:'delete', publish:'removeLast'});
}});
