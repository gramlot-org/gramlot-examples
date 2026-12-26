# 行公式 · 合计、增值税和链式计算

包含 `formula` 的列为每一行计算其字段并将结果写入行 Bag。下面的订单行计算行合计、增值税金额和毛额。

## 试试看

- 更改某一行中的数量并离开单元格。
  该行的合计、增值税额和含税总额都会更新。
- 更改 **增值税 %** 并在网格上方输入（`live=True`），每行的增值税额和
  含税总额都会更新；页面 Data `sample.vat` 是输入源。
- 更改单价。此时依次重新计算合计、增值税金额和毛额。
  按此顺序。
- 打开检查器：公式结果被写入行节点，
  ，因此基于相同行的其他网格或表单也能看到结果。

## 阅读代码

```python
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('tax', dtype='N', formula='total * vat / 100',
         formula_vat='^.vat', calculated=True)
s.column('gross', dtype='N', formula='total + tax', calculated=True)
```

公式中的名称引用行字段和 `formula_<name>` 参数。 `formula_vat`
已写入 `^.vat` 在该 Data 更改时重新计算； `=path` 会读取当前值而不触发重新计算，其他任何值都是字面量。路径相对于容器 `datapath`，此处为 `sample`.

这些列形成一条链： `gross` 依赖于 `tax`，后者依赖于 `total`。网格按依赖顺序对它们进行计算，无论它们在何处声明，并且会拒绝循环引用。 `calculated=True` 在网格配置时计算公式；否则在首次依赖项更改时运行。

价格和增值税是精确的十进制数（`dtype='N'`）。这里的公式是纯算术运算，因此在不编译代码的情况下进行计算，并保持十进制精度。公式在提交的值到达 Bag 时重新计算，而不是在草稿被输入时。也可以使用其他 JavaScript 表达式；它们只能从内联 `struct` 运行，并需要允许内联计算的页面。
