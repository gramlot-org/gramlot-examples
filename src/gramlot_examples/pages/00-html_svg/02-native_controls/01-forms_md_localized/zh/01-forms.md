# 标签和框

> **您将学到的内容**
>
> 使用与
> Gramlot 组件相同的标签框机制，为任何 HTML 元素赋予标签并设置其外框的样式。

`input` 和 `div` 是普通的 HTML 元素。添加 `lbl` 要求 Gramlot 在带有该标签的标签框内呈现元素。 `div` 将其段落保留为子元素：标签框可以围绕内容，而不仅仅是输入框。

`box_width`, `box_padding`, `box_border` 和 `box_border_radius` 设置外部标签框的样式。两个框的宽度相同； `box_max_width="100%"` 让摘要适应较小的面板。边框使用当前主题的颜色。它们独立于 `color` 或 `padding` 元素本身上的属性。尝试更改宽度或内边距，或添加 `lbl_position="L"` 将标签放在左侧。

这与 Gramlot 组件使用的相同标签框，这些组件在下一章中介绍。 `html_button` 显式选择本机 HTML 按钮； `button`
选择 Gramlot 的更丰富的组件。此示例中的本机按钮没有操作。
