# 页脚合计

页脚行对列求和。 `footer='Totals'` 显示带标题的行，以及
`totalize=True` 在列上对其字段求和。

## 试试看

- 读取页脚：总数量和订单总额，格式为
  `footer_format='0.00'`.
- 在网格下方， **订单总额** 是从
  `^.totalize.total` 在数据中读取相同合计的页面元素。
- 搜索 `lamp`。网格显示两行，但页脚和页面总额
  不会改变：合计涵盖存储的每一行，而不仅仅是显示的行。
- 打开检查器并找到 `sample.totalize`。网格为每个
  汇总列写入一个路径。

## 阅读代码

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', footer='Totals', searchOn=True, height='340px')
s.column('quantity', dtype='L', totalize=True)
s.column('total', dtype='N', formula='quantity * price', calculated=True,
         totalize=True, footer_format='0.00')
main_content.div().span('^.totalize.total', dtype='N', format='0.00')
```

`footer=True` 显示没有标题的行。 `totalize=True` 将合计发布到
`.totalize.<field>` 相对于网格源。文本值， `totalize='.summary.done'`给出另一个数据路径。即使不显示页脚行，合计也会被发布。布尔值计为0和1。

`footer_value` 为列设置固定页脚文本。无法计算的合计作为null发布，并显示为带错误工具提示的破折号。筛选行的合计不会被发布。
