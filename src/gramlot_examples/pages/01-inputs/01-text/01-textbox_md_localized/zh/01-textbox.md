# HTML 和组件

**试试看:** 编辑三个名称中的任何一个。它们共享 `customer` 在数据 Bag 中。 使用 **清除名称** 按钮：两个声明都会更新同一个值。

## 声明控件的两种方式

| HTML 标签 | Gramlot 组件 |
| --- | --- |
| `input(type="text", value="^customer")` | `textbox(value="^customer")` |
| `html_button("Clear", connect_onclick="this.SET('customer', '')")` | `button("Clear", action="this.SET('customer', '')")` |

HTML 标签公开浏览器元素。组件添加 Gramlot 界面以支持验证、字段状态或命令选项等行为。当 HTML 名称会选择组件时使用 `html_`
前缀，例如
`html_button` 和 `button`. `input` 已经命名 HTML 标签。

两者都在 Source 中创作。两者都可以绑定到 Data。没有应用代码读取 DOM 来在控件之间复制值。

## 标签和样式是共享的

打开 **选项** 并更改标签位置。第一个 HTML 输入和第一个文本框使用相同的 `lbl` 和 `lbl_position` 机制：labelbox 包装控件。标签不仅限于组件。

样式属性可以单独编写： `width="100%"`, `padding="8px"`,
`color="..."`. `lbl_` 针对标签， `box_` 针对包装器，以及 `box_l_` / `box_c_`
针对标签/控件容器。这里 `box_c_width="100%"` 让控件使用其可用空间。

关闭 **边输入边更新** ，编辑名称，然后离开字段。Data 在 `change` 而不是每次按键时更改。 **只读** 停止输入；但不停止 Data 更新，因此任一“清除”按钮仍会更新字段。

## 阅读代码

`main` 组成比较。 `html_controls`, `components` 和 `options` 各构建一部分。第二个文本框保持原始的两组件绑定测试；HTML 输入添加比较而不创建第二条记录。

`01-textbox_data.tytx` 提供示例客户。 `default` 仅初始化界面选项。此页面介绍组件；验证和按钮课程分别演示它们更丰富的行为。
