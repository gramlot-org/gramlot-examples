/** Build an index from lessons whose host has already assigned frame URLs. */
import {Bag} from '@gramlot/gramlot/page';

export function familyNavigation(families) {
    const tree = new Bag();
    for (const family of families) {
        const branch = new Bag();
        for (const lesson of family.examples) {
            branch.setItem(lesson.key, null, {title: lesson.title, url: lesson.frameUrl});
        }
        tree.setItem(family.key, branch, {title: family.title});
    }
    return tree;
}
