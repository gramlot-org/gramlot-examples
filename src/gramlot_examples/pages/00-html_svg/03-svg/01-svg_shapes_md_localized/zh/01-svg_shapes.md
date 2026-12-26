# HTML 和 SVG

`root.svg(...)` 向与 HTML 页面相同的 Source 树中添加 SVG 绘图。 返回的 `drawing` 是圆形和矩形的父元素，使用 它们熟悉的 SVG 属性声明。 `viewBox` 定义它们的坐标系统。

`role` 和 `aria_label` 为绘图提供可访问的名称。更改 `r` 以 放大圆形，或添加另一个形状：不需要单独的 SVG 文件。

这些是 SVG 元素，就像 `root.div()` 声明 HTML 元素一样。它们的 属性属于 Source；后面的示例可以将它们绑定到变化的 Data。
