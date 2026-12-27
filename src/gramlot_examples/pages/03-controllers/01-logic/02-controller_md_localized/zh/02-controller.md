# 数据控制器

**试试这个:** 更改名称，发送请求并尝试延迟输入。每个部分显示控制器运行的不同原因；计数器使这些触发器可见。

控制器对数据更改做出反应并写入其他值。您学习何时使用控制器来执行操作，而不是使用公式来获得结果。其路径过滤器区分更改发生的位置，而不是谁进行了更改。

**用途:** 数据绑定和本地控制器。

<details>
<summary>更多细节</summary>

**目标:** 为效果选择控制器并识别其触发器。

**课程前提:** [c01 · 公式](01-formula.md).

## 阅读页面

A `dataController` 运行代码以产生效果。在内联代码中， `this` 是其源节点； `this.SET` 写入相对数据。第一个控制器写入 `.invalid`，其指针控制警告。

```python
check.dataController("this.SET('.invalid', !name.trim())", name="^.name", _init=True)
```

请求按钮触发数据路径，而不是HTTP请求。搜索控制器在最后编辑后等待400毫秒。时钟以 `_onStart` 运行并每 `_timing` 秒重复；0禁用重复。

Python在服务器上构建源；其JavaScript对应物在Node/Bun或独立Worker中构建。绑定、操作和任何逻辑在浏览器中执行；包含JavaScript的Python字符串不由Python执行。

## 尝试并预测结果

1. 清除名称：警告出现；输入Ada：它消失。
2. 按两次发送请求：本地计数器变为2，无需服务器调用。
3. 快速输入搜索并暂停：防抖后"搜索中…"出现。将间隔设置为0：后续的定期计时停止。

## 更改它并检查自己

更改 `_delay=400` 到 `_delay=800`，重新加载并输入另一个查询。

**答案:** 最后的文本在大约800毫秒的安静后出现一次；不联系真实的搜索服务。时间是近似的浏览器调度，而不是精确时钟。

## 跨阶段的相同示例

e13在控制器上使用相同的 `_timing` 通过源属性移动SVG圆形。对于重复的控制器效果，提供者拥有计时器清理，因此页面作者没有计时器句柄和没有 `clearInterval`。此处控制器写入数据；e13的控制器写入源属性。

## 高级：过滤更改的路径（0.2.0）

可选部分从 `02-controller.js`使用命名逻辑。两个控制器监视 `.filter.name`，两个监视包 `.filter.address`；每对仅在 `_userChanges`中不同。从重新加载开始：所有计数器都是零。

1. 编辑跟踪的名称，然后离开字段： name_exact/name_all 变为1/1。
2. 按SET键设置名称：两者都变成2/2。对精确路径的程序化写入也符合条件。
3. 替换包含的Bag： name_all 变成3且 address_all 变成1，而精确计数器保持2和0。
4. 更改地址子项： address_all 变成2； address_exact 保持0因为 `.filter.address.city` 位于被监视项的下方 `.filter.address`.

练习：更改 `_userChanges=True` 在精确观察器上设置为False，重新加载并重复。 **答案:** 该观察器现在接受容器/子项事件，就像其配对的未过滤观察器一样。该标志不是人类与代码检测器。用于替换的Data Bag副本仍然是普通Data，不是并行状态存储。

## 限制和下一步

`requests` 此页面上计数已触发的本地事件。高级 `_userChanges` 计数器与 `requests`分开：它们过滤精确路径更改，包括程序化写入，不是人类与代码身份。

继续 [c03·命名逻辑](03-named_logic.md)。另请参阅 [数据绑定指南](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) 解释完整的合约。

**示例数据:** `02-controller_data.tytx` 在Python和JavaScript中提供初始Bag。接口默认值初始化UI状态；绑定处理后续编辑。

</details>
