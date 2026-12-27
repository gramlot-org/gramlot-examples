# 编号和累计和

三个公式不存储在行中。每个网格在其自己的可见行上、按其自己的顺序计算它们：

- `#` 是行号，从 1 开始。
- `+=total` 是以下项的累计和 `total`.

`%=total` 是不同的：它是每行占列总计的百分比（覆盖每一行），并且它像普通公式一样写入行 Bag 中。

## 试试看

- 阅读 **#** 列和 **累计** 列：累计和逐行增长
  并以订单总计结尾。
- 按单价降序排序。数字在新顺序中从 1 重新开始，
  累计和按该顺序累积。
- 输入 `lamp` 在搜索字段中。两个可见行编号为 1 和 2，
  累计和重新开始。这两列的单元格有不同的
  背景：它们仅对可见行编号。具有
  的网格的行标题数字 `rowHeaders=True` 表现相同。
- 清除搜索。数字返回到 1..8，背景消失。
- **占总计的百分比** 不随搜索变化：它覆盖每一行。

按 `#` 或按累计和排序或搜索是错误的，因为这些值源自顺序且不是存储字段；点击其标题不会排序。

## 阅读代码

```python
s.column('position', name='#', formula='#')
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('running', dtype='N', formula='+=total')
s.column('share', dtype='N', formula='%=total', calculated=True)
```

依赖于视图值的公式也是视图值。不同的背景是主题颜色 `--gramlot-grid-filtered-numbering-background`。同一行上的两个网格各自显示其自己的编号。
