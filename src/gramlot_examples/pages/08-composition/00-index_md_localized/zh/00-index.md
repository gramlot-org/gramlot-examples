# 组合与复用

Python页面是普通的Python代码。方法、函数、导入和循环让你从小的、可读的块构建有用的界面。JavaScript页面使用相同的组合模型，包含函数和模块导入。打开 **小组件** 来探索可复用的小部件组。

从 **颜色制造器：一个块，三个上下文**. 它为背景、文本和阴影各构建一次RGB编辑器。每个实例收到不同的
`datapath`；块本身仅知道相对路径，例如 `^.red` 和 `.rgb`.

## 什么使块可复用？

- 将父Source节点传递给函数：它决定了块所在的位置。
- 用相对路径绑定本地值：父节点决定了它使用哪个Data。
- 将可见差异作为参数传递，例如标题和起始值。
- 避免在块内使用固定的DOM ID和绝对Data路径。

不同的数据路径提供独立的值。相同的数据路径故意共享值。两者都不创建新的小部件类型或需要注册集合。只有在贡献新的运行时组件时才需要集合，而不是仅仅为了复用创建现有Source节点的函数。

## 将方法移入模块

从颜色制造器中提取 `color_rgb(self, pane, title, rgb)` 到
`mywidgets.py`，删除 `self`，并保持其主体不变。然后使用普通Python：

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` 必须可在Python服务器环境中导入，就像任何其他Python模块一样。这是项目代码，不是由Gramlot发送的模块。环境包括此助手使用的 `inputs` 集合；页面不重复该声明。如果你也复用颜色制造器的外观，请在你的页面资源中包含其CSS。

在JavaScript中，从模块导出等效的 `colorRgb(pane, title, rgb)` 函数，并在Page模块中导入它。同样保持其集合和CSS依赖项明确。不需要自定义浏览器Logic类：现有的滑块、绑定、dataFormula和简短的Random按钮操作提供了其行为。

在颜色制造器中，浮动调色板拥有选择及其单个Random操作。提取的RGB助手既不需要：它仍然仅接收其父节点、标题和初始通道。完整页面也加载 `layout` 用于 `floatingPane`.

## 为相同的响应式模型设置动画

**埃拉托色尼筛法** 将时间添加到模型中：控制器计时器调用一个算法步骤，该步骤更新数据，而绑定会改变网格。“手动步骤”和定时播放调用同一方法。“开始”、“暂停”和“重置”使该分离变得清晰；该课程解释了计时器间隔及其生命周期。
