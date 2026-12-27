# 工具栏工具 · 导出、打印和行号

一个FrameGrid覆盖八个订单行。三个布尔开关添加工具栏工具：
`export=True`, `printRows=True` 和 `advancedTools=True`。每个工具是一个工具栏命令，可以访问其框架的网格。

## 试试看

- 在搜索字段中输入 `lamp` 。两行保留。
- 打开下载图标（其提示是 **导出**）并选择 **CSV**. 浏览器下载 `grid.csv` ，包含两个
  按查看顺序显示的可见行，列标题在前，值如网格所示。
  显示它们。
- 按单价降序排序，清除搜索并导出 **JSON**. 文件
  是按字段键入的对象数组，包含原始值，按排序顺序排列。
- 导出 **TYTX**, **XML** 和 **Excel**. TYTX和XML保留行标签。Excel
  将数字写为数字单元格。
- 选择 **打印**. 浏览器将可见行打印为纯表格。
- 打开 **…** 菜单（**高级工具**）并选择 **行号**. 行号出现；
  再次选择可隐藏它们。菜单重复导出和打印。

## 阅读代码

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True,
    export=True, printRows=True, advancedTools=True, height='340px')
```

`export=True` 提供CSV、JSON、TYTX、XML和Excel。像
`export='csv,json'` 这样的列表限制格式。文件名是网格标签加格式扩展名。只导出可见行和可见列，所以搜索、排序或列过滤会更改文件。

`printRows` 和 `advancedTools` 遵循与 `searchOn`相同的模式：框架上的开关组成工具栏 `menuline` 其命令属于 `grid`
命名空间。 `grid:lineNumbers` 切换 `rowHeaders`。字面值改变网格Source； `^` 指针改写Data。

示例行在相邻的 `_data.tytx`中，具有精确的十进制价格。不向服务器发送任何内容。
