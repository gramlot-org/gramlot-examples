# 漏斗图

将销售管道的阶段显示为漏斗。

## 尝试

编辑 **交易** 列中的数字：双击单元格、输入、按Enter键。漏斗将以新的宽度重新绘制。清空单元格：该阶段从漏斗中消失；永远不会绘制为零。输入 `0` 以绘制零。

各阶段保持行的顺序。图表不会对其进行排序。

## 读取声明

- `frameGrid(storepath='.rows', rowMode='values')` 和 `chartFunnel(storepath='.rows', rowMode='values')` 读取相同的数据袋。单元格编辑会写入该袋，两者都重新绘制。
- `chartFunnel` 取 `captionField` 作为阶段名称和一个度量： `measure='deals'` 将其命名。
- `seriesOptions='^.options'` 包含度量的标题（`Deals`）显示在工具提示中。
- 负值是图表区域中显示的错误。
- 仅ECharts引擎绘制漏斗。

## 这个示例说明

图表类型改变了相同行的绘制方式。数据、网格和绑定保持不变。
