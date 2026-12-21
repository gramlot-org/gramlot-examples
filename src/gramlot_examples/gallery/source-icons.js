import {readFileSync} from 'node:fs';

const icon = new URL(import.meta.resolve('@gramlot/gramlot/assets/branding/svg/gramlot-mark-primary.svg'));
// Optical weight for the small toolbar rendering only, in the mark's own units.
const markStyle = '<style>g[fill]{stroke-width:28;stroke-linejoin:round}g[fill="#456BC4"]{stroke:#456BC4}g[fill="#FFC400"]{stroke:#FFC400}</style>';
export const logo = 'data:image/svg+xml;base64,' + Buffer.from(readFileSync(icon, 'utf8').replace('</svg>', markStyle + '</svg>')).toString('base64');

export const sourceIcons = Object.fromEntries(['python', 'javascript', 'rust'].map(name => [
    name, 'data:image/svg+xml;base64,' + readFileSync(new URL(`./source-icons/${name}.svg`, import.meta.url)).toString('base64')
]));
