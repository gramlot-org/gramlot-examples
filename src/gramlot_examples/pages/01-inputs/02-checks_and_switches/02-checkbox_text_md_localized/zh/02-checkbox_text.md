# checkBoxText

选择多个值,同时在Data中保留其 **codes** 并显示其
**descriptions**. 三个groupBoxes分别用于Inline、Popup和Hierarchy。单个parent将页面限制为 `34rem`，组之间有间距;在窄屏幕上会缩小。这些组织控件而不引入新的Data路径,因此两个城市控件仍然共享相同的值。

相邻的 `02-checkbox_text_data.tytx` 提供初始城市codes和空选项Bag; `main` 仅声明控件和远程加载。

## Inline

第一个控件省略 `popup`:其默认值为 `False`。仅checkboxes可见,没有文本字段或chevron。紧凑的Columns comboBox提供1、2或3; `columns="^columns"` 观察选择并 `cols="==Number(columns)"` 将其文本转换为布局所需的整数。可选的只读控件绑定 `readonly` 跨越所有三个示例。

## Popup和可编辑的descriptions

第二个控件使用 `popup=True`。其集成的chevron打开相同的选择。两个城市控件都绑定 `value="^cities"`，因此更改一个会立即更新另一个。 `code` 下方显示真实Data值。

`MI:Milano` 将code与description配对。初始Data `MI,TO,CO` 因此读取
`Milano,Torino,Como`。追加 `,pa`，选择Pavia或继续输入,然后按Enter:Data变为 `MI,TO,CO,PV`。移除description以移除其code。清空文本或取消选中所有城市设为null。检查立即提交;文本在Enter时提交或当您离开字段时提交。Escape放弃未完成的编辑。

未知或模糊的descriptions在Source上保持草稿状态,Data保持不变,并阻止表单接受。匹配忽略大小写。对于重复的captions或包含逗号的captions,使用checkboxes。 `_dv_displayedValue` 在值节点上保存已解析的descriptions;这不是存储的选择。

## Hierarchy

`hierarchical=True` 在原始Bag上重用Gramlot的checkbox树。此示例是内联的;添加 `popup=True` 将相同的树放在popup中。检查 **manual** 并展开它:其children遵循检查,而 **fixed** 保持选中且无法编辑。 `checkChildren=True` 是默认值。

`dataRemote` 通过小端点加载options Bag。端点构建层次结构并声明禁用的node;不需要应用程序检查代码。值包含路径如 `manual.guide`。使用 `identifier="code"`
用于每个node的显式codes,并 `labelAttribute="caption"` 用于captions。未加载分支中的codes在加载后被识别。键入不会加载整个层次结构。见 **分层选择** 有关使用延迟子元素的示例。

## 远程平面列表

对于平面数据库选择，请使用 `dbtable` 或端点 `method` 而不是 `values`。 完整的符合条件的列表将被加载，包括任何已配置的条件。请参阅数据库复选框示例；分层Bag继续使用 `dataRemote`.
