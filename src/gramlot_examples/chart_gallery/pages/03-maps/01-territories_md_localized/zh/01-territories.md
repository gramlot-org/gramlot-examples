# 地区

将行匹配到小型虚构GeoJSON地图，并更改显示的值。

## 试试

打开 **图表** 在网格工具栏中。打开 **图表设置** 选择兼容的引擎、类型和度量。在浮动图表保持打开状态时在网格中搜索：图表跟随过滤的行。清除搜索以还原它们。关闭并重新打开图表：您的配置将被保留。

## 阅读声明

- `datapath="report"` 赋予此框架自己的状态作用域。其图表配置为 `report._chart`.
- `storepath=".rows"` 读取该作用域中的行。 `rowMode="values"` 表示每行是字段值的Bag。
- `searchOn=True` 和 `chart='map'` 创建共享工具栏控件。此示例不构造搜索字段或图表按钮。
- `chart_engine` 和 `chart_captionField` 初始化引擎和类别。后续编辑保存在 `._chart`中，而不是单独的应用程序对象。
- `frame.grid.struct()` 及其列描述相同数据在网格中的显示方式。数字 `dtype` 声明提供类型化网格显示和搜索。
- 相邻的TYTX包含小型数据集和初始度量选择。无需数据库或定制RPC。

## 这教会了什么

这是一个虚构的三地区地图。JSON文本位于Data中； `dataFormula` 将其解析为现有GeoJSON配置字段。每个行区域必须匹配一个 `properties.name`. `chart_mapValueField` 选择度量。在ECharts或Plotly中尝试2D地图；ECharts也提供地理3D。无需边界服务或网络下载。
