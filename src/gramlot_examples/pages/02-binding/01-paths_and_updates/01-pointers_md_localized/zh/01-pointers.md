# 绑定路径

**试试看:** 通过绝对路径、相对路径和锚点比较同一个值。编辑一个字段，观察只有绑定到该路径的视图会改变。

字段和文本共享相同的值。编辑一个字段，看哪些文本会跟随它改变。你将学到以下差异： `^` （持续关注）和 `=` （读取但不订阅），以及数据路径如何定位一个值。

**使用:** Source、Data、指针和原生绑定。没有端点调用。

<details>
<summary>更多详情</summary>

**目标:** 解析数据路径并预测编辑后哪些文本会跟随改变。

**课前准备:** [e01 · Hello World](../../00-html_svg/01-html_basics/01-hello_world.md), [e06 · Forms](../../00-html_svg/02-native_controls/01-forms.md).

## 阅读页面

`^` 读取并订阅； `=` 读取但不订阅。 `datapath="settings"` 使 `.caption` 相对于 `settings`。同名的 `_data.tytx` 伴生程序在首次显示前初始化示例数据。

```python
settings.textbox(lbl="Caption", value="^.caption", id="caption-field")
settings.p("=.caption", id="first-caption")
```

标题使用绝对 `^settings.caption`. `#settings.caption` 使用 Source 节点的上下文和 `nodeId="settings"`; `#FORM.name` 使用最近的表单上下文。 `.name?role` 读取一个数据 **属性**, 不是 DOM 属性。

Python 在服务器上构建 Source；其 JavaScript 对应物在 Node/Bun 或独立 Worker 中构建它。绑定、操作和任何逻辑在浏览器中执行；Python 中包含 JavaScript 的字符串不会被 Python 执行。

## 试试看并预测结果

1. 最初期望“指针”、Ada Lovelace 和数学家。
2. 输入“My caption”并 **离开字段**: 标题和符号引用会改变，但 `=` 段落仍然显示“指针”。
3. 将 Role 改为 Writer 并离开字段：角色显示改变；人名不改变。

## 改变它并自我检查

仅将段落从 `"=.caption"` 改为 `"^.caption"` 然后重新加载；再次编辑标题。

**答案:** 现在它也会跟随改变。这个单字符改动添加了一个订阅，而不是另一个事件处理程序。控制器的 `=` 参数不同：它在每次控制器运行时被读取，不会触发该运行。

## 跨阶段的相同示例

早期的 e01 呈现了一个字面标题。这里的声明是 `pane.h1("^settings.caption")` 加上初始化的数据。在编辑时，不需要创作的 Source 查找/`setValue` ：指针提供了该连接。初始状态和运行时行为现在是分开的。

## 高级：来自不同来源的同名（0.2.0）

添加的部分有一个 `_anchor` 在数据上下文 `contexts`，然后一个带有的子元素 `.child`。阅读三个段落：本地 `.name` 读取 Inner； `#ANCHOR.name` 读取 Outer。 `^.#parent.name` 从已解析的本地 Data 上下文开始 `contexts.child`，取消其最后一个段并读取 Outer。 `#parent` 是 Data-path 段，不是 Source-node 查询。单独的前导 `^#parent.name` 不是这里使用的声明。

将 `contexts.name` 更改为 Outside，在 `01-pointers_data.tytx` 中并重新加载。 **回答:** 锚点和父路径段落会更改；本地读取保持为 Inner。现在更改 `contexts.child.name`：仅本地段落会更改。 `nodeId`、HTML `id`和 Data 上下文是不同的身份。

## 限制和下一步

此处的输入使用 `change`，不是实时键盘输入。不要在 Data 路径前面加上 Source `main` 路径。高级部分区分 `#ANCHOR` 和 Data-path 段 `.#parent`；不要将 `#parent` 视为 Source-node 标识符。

继续 [b02 · Variable datapath](02-variable_datapath.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) 说明完整的契约。

**示例数据:** `01-pointers_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。接口默认值初始化 UI 状态；绑定处理后续编辑。

</details>
