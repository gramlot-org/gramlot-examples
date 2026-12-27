import {execFileSync} from 'node:child_process';

// The Python CI job checks the same generated index after installing the page grammar.
if (!process.env.CI && !process.env.GITHUB_ACTIONS) {
    execFileSync('python3', ['scripts/localize.py'], {stdio: 'inherit'});
}
