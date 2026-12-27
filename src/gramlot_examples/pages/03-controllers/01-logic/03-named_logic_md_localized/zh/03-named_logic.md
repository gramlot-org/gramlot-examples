# 在Logic类中组织行为

**试试看:** 改变价格并比较折扣结果和变化计数器。页面声明字段；两个命名的Logic方法提供行为。

打开 **代码 → Logic** 查看页面如何在 `logic` 代理上注册这两个方法。价格公式和变化计数器使用相同的价格绑定。

<details>
<summary>更多详情</summary>

**目标:** 通过命名Logic方法重用浏览器行为。

**课程之前:** [c01 · 公式](01-formula.md), [c02 · 控制器](02-controller.md).

## 读取页面

Python页面声明 `func="finalPrice"`; `03-named_logic_aux.js` 在 `logic` 代理上为所有三种语言注册浏览器方法。公式方法接受已解析的参数并返回值。控制器方法接收 `(node, kwargs)` 并使用 `node.SET`.

```python
pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
```

`finalPrice` 在阈值处或以上应用10%折扣。计数器保持 `this.changes` 在浏览器代理上并通过 `node.SET`.

发布计数和原因。Python在服务器上构建Source；其JavaScript对应物在Node/Bun或独立Worker中构建它。绑定、操作和任何Logic在浏览器中执行；Python包含的JavaScript字符串不由Python执行。阅读库的 **logic.js** 选项卡（Logic类来自 `03-named_logic.js`）在Python源代码旁边。

## 尝试它并预测结果

1. 初始价格80产生最终80；变化控制器尚未计数编辑。
2. 将Price替换为120：最终变为108。对于每个发出的输入编辑，变化计数都会增加； `_reason` 解释触发器。

## 改变它并自检

添加第二个公式使用 `func="finalPrice"`另一个结果路径 `.other_final`和 `threshold=200`；添加一个段落，将其绑定到 `.other_final`.

**答案:** 在价格120处，原始公式给出108，第二个给出120。重用相同的方法；仅声明和阈值不同。

## 资源练习

创建 `03-named_logic.css` ，放在页面文件旁边，然后添加 `#final { font-weight: bold; }`。重新加载并检查样式表请求。最终价格以粗体显示，因为服务器加载匹配的伴随样式表。完成练习后删除临时样式。

## 限制和下一步

命名Logic无需运行时内联编译。根 `func` 方法不会成为命名 `connect_on` 组：点号事件名称需要公共FileServer库中不可用的资源组。仅服务器导入不能放在浏览器为Logic导入的模块中。

继续使用 [c04 · 内联表达式](04-inline_expressions.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-060) 解释完整的契约。

**样本数据:** `03-named_logic_data.tytx` 在Python和JavaScript中提供初始Bag。界面默认值初始化UI状态；绑定处理后续编辑。

</details>
