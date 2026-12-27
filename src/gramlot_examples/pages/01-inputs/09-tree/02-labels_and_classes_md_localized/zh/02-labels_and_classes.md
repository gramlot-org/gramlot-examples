# 自定义树标签和行样式

**试试这个:** 选择“笔记”并重命名它。标题会改变，但其节点键和选定路径保持稳定。

从 Bag 元数据设置标题和行的样式，具有单独的已打开、已关闭和已选定状态。

## 试一试

`labelAttribute="caption"` 使用节点属性；缺少的属性会回退到节点标签。空标题保持为空。默认标题类使用 `labelClassOpened` 或 `labelClassClosed` 当不为空时，否则 `labelClass`. `selectedLabelClass` 在选定时添加。 `node_class` 设置节点容器的样式。类公开为 CSS 部分，例如 `.styled-tree::part(caption-open)`。打开“文档”，选择“会议记录”并重命名它。选定的路径保持 `documents.notes`.

**示例数据:** `02-labels_and_classes_data.tytx` 在 Python 和 JavaScript 中提供初始 Bag。界面默认值初始化 UI 状态；绑定处理后续编辑。
