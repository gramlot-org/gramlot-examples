# 订单卡片

准备一份十二盏车间灯的订单：确认客户联系方式、检查发票地址并安排送货到车间。每张卡片为相关的一组字段提供清晰的边界。当字段折叠时，其标题保持可见。下面的简报始终遵循相同的数据。

## 尝试完整工作流程

1. 更改客户名称；其卡片标题和简报会一起更新。
2. 更正车间城市和卸货说明。账单地址保持
   不变，因为每张卡片都有其自己的数据路径。
3. 勾选 **已审核** 在每个客户、发票和送货标题中，在检查
   该部分后。标题通过 `checkboxLabel="Reviewed"`.
   计数器报告已审核的三个部分。外部"送货已审核"
   复选框编辑与送货标题相同的状态。
4. 折叠车间地址，然后折叠其送货父级。重新打开父级：
   地址保持折叠。按Enter或Space激活折叠符号；单击折叠
   标题展开卡片。外部"折叠送货"复选框也有效。
5. 重新加载订单卡片。再次获取源代码，但草稿、审核标记和折叠
   状态位于数据中并被恢复。仅折叠不发出请求。

## 源和所有权

`order_cards` 返回具有编写字段和两个远程填充地址/送货卡片的客户卡片。 `order_delivery_fields` 组成嵌套的车间卡片。 `order_address_fields` 被重复用于账单和运输。所有Python
`@source` 定义在代码中，有等效的JavaScript页面。

客户标题在顶部；发票标题在左侧，送货标题在右侧。折叠的侧标题按行排列。 `title` 使用普通绑定；无需卡片特定的标题模板。 `collapsed` 和 `checkbox`
使用可写的^指针，相对于每张卡片的数据路径。只读/字面参数不获得单独的本地状态。示例数据由 `_data.tytx` 标准同名伴随初始化。

## 传统参考和范围

基于 `projects/gnrcore/packages/test/webpages/gnrwdg/test_grouplet_card.py`，尤其是 test_0_plain, test_3_sides, test_4_bound_state 和 test_5_nested，加上
`gnrjs/tests/grouplet_card.test.js` 和 `gnrpy/tests/web/grouplet_card_test.py`。与传统的调用者相对状态路径不同，所有卡片参数遵循普通Gramlot数据路径解析。使用布尔值collapsible/collapsed，而不是'closed'。

审阅标记是本地检查清单，不是验证或数据库提交。此增量尚不包括菜单/Clear、内联文档、useForm、自动保存或资源配置文件加载。这些是单独计划的增量。
