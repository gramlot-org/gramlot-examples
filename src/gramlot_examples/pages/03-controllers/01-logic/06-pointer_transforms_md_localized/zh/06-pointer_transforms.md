# 数据绑定表达式

**试试这个:** 更改数字并比较其CSS宽度和格式化文本。表现形式改变；存储的数字保持其类型。

调整条形大小、启用字段并显示金额。相同的类型化Data驱动所有三个：您学会何时生成文本以及何时保留布尔值或数字。

**用途:** Source、Data、属性指针和页面格式化程序。没有Web Components或端点调用。早期课程保留其发布范围。

**试试:** 在Width中输入80，然后清除它。打开Draft以编辑Name。更改Amount并将显示的文本与悬停时显示的标题进行比较。

<details>
<summary>更多细节</summary>

## 一个值，一个模板

数字通过指针后的模板变成CSS文本：

```python
main_content.div(width="^.width:{}px")
```

读取 `.width`，然后替换 `{}` 在之后的文本中 `:`。Data数字38变成CSS字符串 `38px`；Data仍然包含38。普通 `${...}` 文本是字面的： `width="${pixels}px"` 会设置确切的字符串并且不读取任何内容。要使用同一节点的另一个属性，请在 `:`之后的插槽中写入其名称，如 [c16 · 属性投影](../03-events/03-attribute_projection.md) 所示。

## 表达式保持其结果类型

```python
state.textbox(lbl="Name", id="name-input", value="^.name", readonly="^.draft:=!{}")
```

之后 `:=` 是一个JavaScript表达式。如果Draft为false， `!{}` 为true：Name是只读的。Draft为true时它变成可编辑的。 `:!{}` 会创建文本，这不是预期的布尔值结果。

保持 `value` 作为纯指针：后缀转换不允许用于小部件值。它们不定义如何将编辑的文本转换回Data。

## 先格式化，后掩盖

对于段落的内容，普通属性是最清晰的选择：

```python
main_content.p("^.amount", format="0.00", mask="Total: {} €")
```

`format` 使用页面区域设置生成数字文本； `mask` 包装该文本。此页面声明 `locale = "it-IT"`，所以1234.5显示为 `Total: 1234,50 €`.

对于诸如工具提示的属性，使用表达式内的相同格式化程序：

```python
main_content.p("Amount tooltip", title="^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})")
```

第一个 `{}` 传递类型化的金额。引用的 `'{} €'` 是传递给 `_F`的掩盖；它不是另一个指针占位符。 `_F` 调用此页面的 `gramlot.format` 并且不创建全局函数。

## 空值

普通模板插槽需要非空值。Null或空字符串使整个模板为null；目标应用其通常的null行为。 `0` 和 `False` 是有效值。使用 `{?}` 显式允许空字符串，例如 `title="^.name:Customer: {?}"`。它仍然不允许null。

表达式接收类型化值，包括null。独立的 `mask` 包装格式化文本； `gramlot.format(None)` 返回空文本而不应用掩盖。

**练习:** 仅改变 `readonly="^.draft:=!{}"` 至 `readonly="^.draft"`. **结果:** 复选框现在具有相反的效果；名称绑定不改变。

**示例数据:** `06-pointer_transforms_data.tytx` 在Python和JavaScript中提供初始的Bag。接口默认值初始化UI状态；绑定处理后续编辑。

</details>
