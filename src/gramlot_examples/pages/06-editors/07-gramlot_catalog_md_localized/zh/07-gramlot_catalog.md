# 使用 gramlotCatalog 探索组件

按调色板图标打开目录。通过标题栏移动窗口或从角落调整其大小。关闭它并再次按调色板重新打开。

在 **Gramlot**, 中将 **Variant** 从 **Default** 更改为 **primary**. 。按钮会改变，Python 代码片段会获得 `variant="primary"`。再次选择 **Default** 以移除该参数。

搜索 `horizontalSlider` 并选择它。目录为具有独立示例的组件构建实时预览。对于其他条目，使用声明查看组件需要的参数。

选择一个小部件以检查其 **CSS 变量** 及其在当前主题中的值。

在 **Icons**, 中打开 **base → formatting** 以比较 `align-left`的 Regular 和 Fill 绘图，或按名称搜索图标。使用工具栏中的 **Icon size (px)** 调整两个预览的大小。 **Options** 抽屉允许您为 Normal、Hover、Selected 和 Checked 调整字形及其框。站点管理员可以为站点保存可选图标选择，并为当前主题保存样式预设。

## 选择起始组件

。按钮将 `.open` 设置为 true。浮动窗口绑定到该值，当您关闭窗口时清除它。其中心包含目录与 `datapath=".catalog"`。该 Source 节点上的单个 `dataSetter` 设置 `.components.selectedPath` 为 `buttons.button` 当示例打开时。

将 `.selectedPage` 设置为 `icons` 以打开图标网格或 `gramlot` 返回小部件树。为其元素树使用 `html` 和 `svg` 来构建各自的元素树。
