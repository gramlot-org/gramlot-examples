# 项目属性和预览 HTML

**尝试这个:** 编辑绑定值并比较其文本、属性和 HTML 预览。预览在沙箱中运行，不执行脚本。

一个名称在问候语和工具提示中出现，格式不同。您将了解模板和掩码如何重用绑定值而无需复制文本。稍后 **0.2.3** 部分在单独的沙箱框架中预览 HTML。

**使用:** 数据绑定、显式指针模板和文本掩码；沙箱 Data `srcdoc` 仅在稍后部分 (0.2.3) 中。

<details>
<summary>更多详情</summary>

**目标:** 在文本和属性中重用一个 Data 值，然后从沙箱 HTML 文档中区分文本。

**本课之前:** [b01 · 指针](../../02-binding/01-paths_and_updates/01-pointers.md), [b06 · 样式和可见性](../../02-binding/03-presentation/01-style_and_visibility.md), [c04 · 内联表达式](../01-logic/04-inline_expressions.md).

## 阅读页面

模板读取其自身 Source 节点的另一个属性 **指针解析后**:

```python
pane.div("Hover to read the title", customer="^.name",
         title="^.name:Customer: {customer}")
pane.p("^.name", mask="Hello, {}")
```

`:` 打开指针模板。 `{customer}` 读取当前 Source 属性； `customer` 保持为普通投影 DOM 属性。普通 `${customer}` 是文字文本。 `mask` 格式化投影文本；它不启用 HTML。维护的语法使用 `{}`；较旧版本使用 `%s`.

稍后部分使用 `pane.iframe(srcdoc="^.html", ...)`。Data 提供的 HTML 获得 `sandbox=""`：它是一个独立文档，默认情况下脚本/表单/弹出窗口被阻止。普通 `pane.p("^.html")` 会显示文字标记。

## 尝试并预测结果

1. 最初问候语是“Hello, Ada”；悬停卡片，标题为“Customer: Ada”。
2. 输入 Grace：两者都遵循相同的 Data 值。检查卡片：它同时具有格式化的 `title` 和已解析的 `customer` 属性。
3. 清除 Name：问候语变为空；标题保留其创建的前缀。
4. 用以下内容替换 Preview HTML `<h2>Preview two</h2><p>Only this frame changes.</p>`。标题显示在框架内；外部页面保持完整。检查 iframe 的 `sandbox` 属性：它存在且值为空。

## 更改并检查自己

将掩码更改为 `Welcome, {}` 并将标题更改为 `^.name:Guest: {customer}`。保留 Data 指针不变。

**答案:** 一个 Name 编辑仍会使用不同的格式更新两个目标；无需额外提供程序或共享格式化的 Data 值。

单独的无效编辑练习：仅将模板槽重命名为 `{missing}`，然后重新加载。预期出现缺少 Source 属性错误。恢复它。对具有类型化槽的表达式使用 `:=` ；普通 `${...}` 文本不会被内插或使用。

## 跨阶段的相同示例

e02 教授文字直译；b01 添加指针。0.2.0 阶段现在在相同值周围添加呈现，不需要控制器将字符串复制到多个输出。0.2.3 部分明确更晚：iframe 预览不是安全文字直译的替代品，沙箱不隐含小部件或原始 HTML 注入 API。

## 限制和下一步

模板应用于视觉属性，而非节点文本或数据元素声明。静态 Python f 字符串在主机上运行一次。掩码永不解释 HTML。为此练习保持默认空沙箱；不添加脚本权限。文字创作 srcdoc 有不同的约定。JavaScript 对应部分此处使用带引号的模板文本，而非 JS 反引号插值。

继续使用 [c17 · Data exchange](../../04-rpc/03-data_exchange.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-130) 提供完整约定。

**示例数据:** `03-attribute_projection_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认初始化 UI 状态；绑定处理后续编辑。

</details>
