<a id="ge-db-grid-03"></a>
# 数据库查询上的网格

> **你将学到** — 将服务器查询的结果放入Data中并在网格中显示： `dataRpc` → `.selection` → 网格绑定到 `.selection.rows`.

页面读取 `invc.invoice_row` 来自 `test_invoice_pg_xl`
（60,179 张发票，共 410,429 条发票明细）通过现有的Asqueel模型。

## 三个步骤

1. **`dataRpc`** 调用端点 `load_rows` 当页面启动时、当
   **最大行数** 更改（`limit="^.limit"`）以及当 **重新加载** 触发 `.reload`.
   端点运行一个查询并返回一个Bag： `rows`, `count` 和 `requested`.
2. **`.selection`** 接收该Bag（`result_path=".selection"`）。状态栏
   绑定到 `.selection.requested` 和 `.selection.count`.
3. **网格** 是一个 `frameGrid` 带有 `storepath=".selection.rows"`。每条记录是
   一行，其字段为节点属性（`rowMode="attributes"`).

列来自发票行的关系：客户名称和状态跟随
`@invoice_id.@customer_id`、发票号码和日期跟随 `@invoice_id`、产品代码和描述跟随 `@product_id`。数量、单价和总计是存储的发票行值。

## 常驻数据

所有返回的行保留在浏览器中。滚动仅呈现可见的部分；搜索和多列排序作用于每个已加载的行，无需新查询。选择 100 到 100,000 行（默认 1,000 行）可查看选择大小如何随加载和搜索而变化。失败的重新加载会报告错误并保留上次的选择。

## 阅读代码

在 **代码**, 中选择语言并遵循相同的三个部分。网格绑定到行，其底部工具栏显示已加载的计数，端点读取请求的记录数。查询遵循服务器上的客户和产品关系。排序和搜索作用于已加载的行。
