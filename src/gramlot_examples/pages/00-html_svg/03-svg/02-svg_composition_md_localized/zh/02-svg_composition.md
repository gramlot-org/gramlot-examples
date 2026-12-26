# 构建一个 SVG 场景

**试试看:** 找到重复的房屋、树木和花朵。每个小方法接收一个位置;循环重复使用这些方法来创建一个场景。

从较小部分组合而成的 SVG 场景。你将了解到群组和可重复使用的页面构建方法如何使较大的绘图易于理解。

**使用:** Source 和原生 HTML/SVG。无数据绑定。

<details>
<summary>更多细节</summary>

**目标:** 重复使用 Source 构建方法来组建场景。

**此课程之前:** [e03 · 列表](../01-html_basics/03-lists.md), [e08 · SVG 形状](01-svg_shapes.md). 

## 读取页面

`house`, `tree` 和 `flower` 在同一 SVG 中填充群组。变换移动整个群组，使其子坐标保持本地化。

```python
for x in (115, 330):
    self.house(drawing, x)
# Inside house:
group = drawing.g(transform=f"translate({x} 0)")
```

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 中或独立 Worker 内构建。绑定、操作和任何逻辑在浏览器中执行；包含 JavaScript 的 Python 字符串不由 Python 执行。

## 试试看并预测结果

1. 计算两个房屋、三棵树和三朵花。
2. 比较两个房屋：它们的子声明是共享的；只有群组平移不同。

## 更改并检查自己

将房屋位置更改为 `(115, 330, 210)` 并重新加载。

**答案:** 构建了三个房屋。添加的房屋可能与现有场景重叠：循环重复使用声明但不会自动解决布局问题。试试更宽的 viewBox 或刻意重新定位。

## 限制和下一步

这些是构建 Source 的普通 Page 辅助方法，不是配方注册表或组件 API。场景是静态的。

继续学习 [e10 · 带图标的卡片](../04-page_composition/01-cards_with_icons.md)。请参阅 [编写参考](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) 说明完整的约定。

</details>
