# 组合与复用

Python 页面是普通 Python 代码。方法、函数、导入和循环让你从小的、可读的块构建有用的界面。JavaScript 页面使用相同的组合模型，包含函数和模块导入。

从以下开始 **色彩制作器：一个块，三个上下文**. 它为背景、文本和阴影构建一个 RGB 编辑器三次。每个实例接收不同的
`datapath`；块本身仅知道相对路径，如 `^.red` 和 `.rgb`.

## 是什么让一个块可复用？

- 将父 Source 节点传递给函数：它决定了块的位置。
- 用相对路径绑定本地值：父节点决定了它使用哪个 Data。
- 将可见差异作为参数传递，例如标题和起始值。
- 避免在块内使用固定的 DOM ID 和绝对 Data 路径。

不同的数据路径给出独立值。相同的数据路径故意共享值。两者都不创建新的小部件类型或需要注册集合。当你贡献新的运行时组件时需要集合，而不是仅仅为了复用一个创建现有 Source 节点的函数。

## 将方法移入模块

从色彩制作器中提取 `color_rgb(self, pane, title, rgb)` 到
`mywidgets.py`，移除 `self`，并保持其主体不变。然后使用普通 Python：

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` 必须在 Python 服务器环境中可导入，像任何其他 Python 模块一样。这是项目代码，不是 Gramlot 提供的模块。该环境包括 `inputs` 此帮助程序使用的集合；页面不重复该声明。如果你也复用色彩制作器的外观，请在页面资源中包含其 CSS。

在 JavaScript 中，从模块导出等效的 `colorRgb(pane, title, rgb)` 函数并在 Page 模块中导入它。也保持其集合和 CSS 依赖关系明确。不需要自定义浏览器 Logic 类：现有的滑块、绑定、dataFormula 和短 Random 按钮动作提供其行为。

在色彩制作器中，浮动调色板拥有选择及其单个 Random 动作。提取的 RGB 帮助程序既不需要：它仍然仅接收其父级、标题和初始通道。完整页面也加载 `layout` 用于 `floatingPane`.

## 为相同的反应式模型制作动画

**埃拉托斯特尼筛法** 向模型添加时间：控制器计时器调用一个算法步骤，该步骤更新 Data，绑定改变网格。Manual Step 和定时播放调用同一方法。Start、Pause 和 Reset 使该分离变得可见；课程解释计时器间隔及其生命周期。
