# 语义页面

**尝试一下:** 使用 Story 和 Notes 在各部分之间切换。比较标题、导航、主要内容和页脚与源代码中的结构。

具有标题、导航、主要内容和页脚的页面。您将了解 HTML 如何为每个部分赋予角色，以及链接如何指向页面内的部分。

**用途:** 源代码和原生 HTML/SVG。无数据绑定。

<details>
<summary>更多细节</summary>

**目标:** 构建语义区域并将导航连接到它们的 ID。

**本课程前置内容:** [e02 · 文本和链接](02-text_and_links.md), [e03 · 列表](03-lists.md). 

## 阅读页面

Source 声明 `header`, `nav`、一个主要标志、一个 `article`、一个 `aside` 和 `footer`. `aria_label` 命名导航。Story 和 Notes 链接指向 `id="story"` 和 `id="notes"`.

```python
nav.a("Story", href="#story")
article = main_content.article(id="story", class_="stack")
```

此处 `main_content` 是一个元素变量，不同于 Page 方法 `main(root)`.

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建它。绑定、操作和任何逻辑在浏览器中执行；包含 JavaScript 的 Python 字符串不由 Python 执行。

## 尝试并预测结果

1. 激活 Notes，然后激活 Story。每个链接指向预览内的其部分。
2. 检查 Source：视觉卡片和语义标志是声明，而不是单独的 HTML 模板。

## 修改并检查

添加 `main_content.article(id="references").h2("References")` 和一个导航链接包含 `href="#references"`.

**答案:** 第三个目标出现；浏览器处理跳转。单独添加链接不会创建文章。

## 限制和下一步

标志标记本身不能证明整个应用程序的可访问性。本课程没有客户端路由器或数据库。

继续学习 [e05 · 表格](05-tables.md)。另请参阅 [创作参考](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) 说明完整合同。

</details>
