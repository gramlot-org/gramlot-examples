# 状态和客户

选择客户后更改状态。硬性条件保留旧选择并显示错误；弱性条件是首选项。参数是响应式数据绑定。在全名和代码之间切换状态标签： caption_field 刷新标签同时保留所选键。

**自由文本或客户** 是 `dbComboBox`：其值是文本本身。Enter 保留自由文本；箭头或点击从相同客户表中选择建议，且 `selected_suburb` 将该客户的地点复制到数据中。

主机为发票 PostgreSQL 数据库提供只读 Asqueel 选择器服务。这两个 `dbSelect` 控制和 `dbComboBox` 调用相同 `dbSelect` 端点。它们的选定值和标题属于此页面的 `selection` 数据分支。
