/**
 * The browser file of the lesson 02-sieve. It adds its methods to the proxy `logic`:
 * the name `reset` in the page names the method `gramlot.logic.reset`.
 */

import {Bag} from '@gramlot/gramlot/page';

gramlot.addProxy('logic', {
    reset(node) {
        node.SET('.running', false);
        const cells = new Bag();
        for (let number = 1; number <= 100; number++) cells.setItem(`n${number}`, number === 1 ? 'excluded' : 'pending');
        node.SET('.cells', cells);
        for (const [key, value] of Object.entries({prime: 0, multiple: 101, current: 0, count: 0, steps: 0, done: false})) node.SET(`.${key}`, value);
        node.SET('.message', 'Ready. 1 is not prime. Press Step to discover 2, or Start to play.');
    },

    start(node) { if (!node.GET('.done')) node.SET('.running', true); },
    pause(node) { node.SET('.running', false); },

    step(node) {
        if (node.GET('.done')) return;
        const cells = node.GET('.cells');
        let prime = node.GET('.prime'), multiple = node.GET('.multiple');
        if (multiple <= 100) {
            node.SET(`.cells.n${multiple}`, 'composite');
            node.SET('.current', multiple);
            node.SET('.multiple', multiple + prime);
            node.SET('.message', `${multiple} = ${prime} × ${multiple / prime}: mark it composite.`);
        } else {
            do { prime++; } while (prime <= 100 && cells.getItem(`n${prime}`) !== 'pending');
            if (prime > 100) {
                node.SET('.done', true);
                node.SET('.running', false);
                node.SET('.current', 0);
                node.SET('.message', 'Complete: 25 primes up to 100. Reset to explore again.');
                return;
            }
            node.SET(`.cells.n${prime}`, 'prime');
            node.SET('.prime', prime);
            node.SET('.current', prime);
            node.SET('.multiple', prime * prime);
            node.SET('.count', node.GET('.count') + 1);
            node.SET('.message', prime * prime <= 100 ? `${prime} is prime. Cross out its multiples, starting at ${prime * prime}.` : `${prime} is prime. Its square is beyond 100.`);
        }
        node.SET('.steps', node.GET('.steps') + 1);
    },
});
