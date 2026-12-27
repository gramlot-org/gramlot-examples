# 行工具 · 添加、复制和删除

三个更多的开关 `frameGrid` 改变存储 Bag 的行:
`addrow`, `duprow` 和 `delrow`。它们需要一个可编辑的列，以及 `duprow` 和
`delrow` 还需要一个选择模式。 `gridsemaphore` 显示编辑状态。

## 试试看

- 选择 **添加行**. 末尾出现一行，描述为 `New item` 和
  数量 1，值为 `addrow_defaults`。双击一个单元格来编辑它。
- 选择两行（Ctrl/Cmd+点击）并选择 **复制**. 每个选定的行都会
  复制到具有新身份的新行。
- 选择一行并选择 **删除**. 所选行被删除。
- 查看 **错误** 和 **变化** 工具栏末尾的计数器。添加、
  复制或删除一行会增加 **变化**; 在正在编辑的单元格中输入无效值
  会增加 **错误**.

## 阅读代码

```python
frame = main_content.frameGrid(
    datapath='sample', storepath='.rows', rowMode='attributes',
    selectionMode='multi', addrow=True,
    addrow_defaults={'description': 'New item', 'quantity': 1},
    duprow=True, delrow=True, gridsemaphore=True, height='340px')
```

每个工具都是 `grid` 命名空间的工具栏命令: `grid:addrow`,
`grid:duprow` 和 `grid:delrow`。它们改变行 Bag，因此公式、总计和编辑会话会像任何其他变化一样看到新行。

`gridsemaphore=True` 向工具栏添加 `editingStatus` 。该框架成为网格使用其会话的表单，因此该框架需要自己的 `datapath`；这里是
`sample`。如果没有可编辑的列，或者对于 `duprow` 和
`delrow`没有选择模式，网格在配置时会报告错误。重新加载示例会恢复示例 Data：没有保存到数据库。
