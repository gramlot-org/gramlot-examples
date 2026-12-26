# 选择 · 无、单选和多选

网格根据 `selectionMode`选择行。网格上方的单选按钮组将模式写入 Data，网格读取该模式。网格下方的列表显示网格发布的内容。

## 尝试

- 选择 **多选** （默认值）。点击一行，然后 Ctrl/Cmd+点击另一行以切换
  它，Shift+点击选择从第一个到该行的范围。Ctrl/Cmd+A 选择
  所有可见行。
- 读取 **selectedPkeys**: 所选行的标识，按
  选择的顺序。 **selectedId** 是当前行。 **selected_description** 列出
  不同的描述。 **selectionLength** 计算所选行的数量。
- 选择 **单选**. 点击选择一行，上/下键移动当前行。
  已选择的行保持选中，直到下一次点击。
- 选择 **无**. 选择被清除，点击不选择任何内容，列表
  保持为空。
- 排序标题或使用排除选定行的过滤器搜索：排序保留选择，而离开视图的行会失去选择。

## 阅读代码

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', rowHeaders=True,
    selectionMode='^.mode', selectedId='^.id', selectedPkeys='^.keys',
    selected_description='^.names', height='300px')
```

每行由其节点标签（`r1`、`r2` 等）标识。网格仅向已声明的发布路径写入数据。本例声明了 `selectedId`、`selectedPkeys` 和 `selected_<field>` 系列路径。网格始终会在其他路径旁写入 `selectionLength`。其他路径（如 `selectedIndex`、`selectedRowidx`、`selectedNodes` 和 `selectedRowData`）的工作方式相同。

网格声明 `selectionMode` 和 `selected_<field>`，所以 `frameGrid` 将它们路由到网格，不带前缀。路径相对于容器
`datapath`，所以网格下方的页面用 `^.id`, `^.keys`, `^.names`
和 `^.selectionLength`读取它们。选择永远不会被计为编辑更改。
