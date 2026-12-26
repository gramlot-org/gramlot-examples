# 跨数据库适配器的客户

搜索客户，选择它并检查地点和完整州名。重新打开并清除选择。在 dbComboBox 中，Enter 保留自由文本；箭头或点击选择建议。

Asqueel 主机传递 `auxColumns='@state.name'` 直接传递，不带模型 aliasColumn。Asqueel 返回 `_state_name`; `selected__state_name` 将其写入页面 Data。辅助列使用模型标签显示客户和州。同一 Python 页面接收来自其运行器的 SQLAlchemy/Django 已注册 `state_name` 投影；这些提供者保留其本机外连接和 F 注解。

源有 3,200 个客户。副本保留每一行及其 21 个物理列。未添加任何逻辑删除策略或州名物理列。只读提供者最多返回十个建议。
