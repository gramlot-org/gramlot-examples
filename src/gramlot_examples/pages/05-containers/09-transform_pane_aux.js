/**
 * The browser file of the lesson 09-transform_pane. It adds its methods to the proxy `logic`:
 * the name `resetPose` in the page names the method `gramlot.logic.resetPose`.
 */
gramlot.addProxy('logic', {
    resetPose(node) {
        node.SET('.pose.x', 0);
        node.SET('.pose.y', 0);
        node.SET('.pose.rotate', 0);
        node.SET('.pose.zoom', 1);
    },

    recordGesture(node, {x, y, rotate, zoom}) {
        node.SET('.gestureCount', node.GET('.gestureCount') + 1);
        node.SET('.lastGesture',
            `Last gesture: X ${x.toFixed(1)} px, Y ${y.toFixed(1)} px, angle ${rotate.toFixed(1)}°, zoom ${zoom.toFixed(2)}×.`);
    },
});
