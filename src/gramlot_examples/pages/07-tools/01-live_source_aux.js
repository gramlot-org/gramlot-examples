/**
 * The browser file of the lesson 01-live_source. It adds its methods to the proxy `logic`:
 * the name `animate` in the page names the method `gramlot.logic.animate`.
 */
gramlot.addProxy('logic', {
    /** Every `_timing` tick: the ball moves along its line; the position depends on elapsed time, not on the tick count. */
    animate(node) {
        const ball = this.page.src.source.getNode('main.main_content.motion.scene.ball');
        ball.setAttr({cx: 160 + 110 * Math.sin(performance.now() / 700)});
    },
});
