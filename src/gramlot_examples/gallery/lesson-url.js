import {withFrameQuery} from '@gramlot/gramlot';

// The name of the introduction of a folder: the file `00-index.js` or `00-index.md`.
export const INDEX = '00-index';

export function lessonUrl(path) {
    return withFrameQuery({src: path, src_wrapper: 'data,gallery'}).src;
}
