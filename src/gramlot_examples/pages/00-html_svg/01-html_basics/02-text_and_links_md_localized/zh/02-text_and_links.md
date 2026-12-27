# 文本和链接

**试试这个:** 跟随本地链接并比较强调、引用文本和代码示例。字面 <tag> 保持为文本而不是变成 HTML 元素。

段落、强调和链接在一个页面中。你将学习如何组合文本和元素，同时保持普通文本安全显示。

**使用:** Source 和原生 HTML/SVG。无数据绑定。

<details>
<summary>更多详情</summary>

**目标:** 撰写混合文本和链接，同时保留字面文本。

**本课之前:** [e01 · Hello World](01-hello_world.md). 

## 阅读页面

段落有文本和 `strong`, `em`, `span` 和 `a` 子元素。 `pre().code(...)` 对呈现代码作为文本。片段链接使用 HTML `id`，而不是 Source 标签。

```python
main_content.h3("A local destination", id="destination")
main_content.a("Jump back to the heading", href="#destination")
```

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建。绑定、操作和任何逻辑在浏览器中执行；包含 JavaScript 的 Python 字符串不会被 Python 执行。

## 尝试并预测结果

1. 找到字面 `<tag>` 文本：它被显示，不会变成元素。
2. 激活“跳回标题”：浏览器移动到“本地目标”。标准链接单独打开外部页面。

## 更改并自我检查

添加 `main_content.h3("More", id="more")` 和 `main_content.a("Read more", href="#more")`.

**答案:** 新链接跳到新标题。仅将 `href` 更改为 `#missing` 不会创建目标：两个名称必须匹配。

## 限制和下一步

外部链接需要网络连接。本地链接是原生浏览器导航，不是 Gramlot 路由器或远程 Source 请求。

继续 [e03 · 列表](03-lists.md)。另请参阅 [创作参考](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) 解释完整约定。

</details>
