# Gramlot 示例

通过逐步构建 Source、Data、HTML/SVG、输入组件、数据绑定、行为和容器等概念来学习当前框架。课程顺序遵循学习先决条件，而非发布时间顺序。

## 课程路线

| 主题 | 从这里开始 |
| --- | --- |
| [HTML 和 SVG](00-html_svg/README.md) | 通过 Source 声明的 HTML 标签和 SVG。 |
| [字段和输入小部件](01-inputs/README.md) | 更丰富的字段、类型化值和共享验证。 |
| [数据和绑定](02-binding/README.md) | 路径、默认值和响应式值。 |
| [逻辑、操作和事件](03-controllers/README.md) | 公式、逻辑和事件。 |
| [RPC 和数据交换](04-rpc/README.md) | 服务器调用、远程 Source 和延迟加载 Data。 |
| [容器和布局](05-containers/README.md) | 区域、标签页、窗口和托盘工作区。 |
| [菜单和工具栏](05-menus/README.md) | 一个命令层级，多种呈现方式。 |
| [网格](05-grid/README.md) | 渐进式 Bag 网格示例，从基本列到完整 FrameGrid。 |
| [文档和代码编辑器](06-editors/README.md) | 文档内容、编辑和预览。 |
| [工具](07-tools/README.md) | 检查和组合 Source；Python 提供示例 IDE。 |
| [小组件](09-grouplets/README.md) | 远程片段、单独实例和嵌套内容。 |
| [组合和重用](08-composition/README.md) | 在不同数据路径下重用小型辅助工具。 |
| [实时处理](10-realtime/README.md) | 流式传输示例和 Data 中的麦克风分析以及图表（演示，列在实时处理、服务器和 AI 演示下）。 |

导航在其根级别将这些主题分组为：基础、字段和输入、数据、逻辑和 RPC、容器和布局、图标和工具栏、网格、图表、编辑器和工具、组合，然后是演示。

每个课程说明要观察的内容，并提供完整的 Python 和 JavaScript 源代码。从其小示例开始，更改一个值，然后将可见结果与 Source 和 Data 进行比较。同一概念可以在更丰富的组合中重新出现。

## 在此运行示例

阅读课程，然后使用其嵌入的 Gramlot 游乐场。在单独的标签页中打开以获得更宽的工作区。Inspector 按钮可以显示其 Data 和 Source。文档构建通过标准无服务器导出器导出真实的 JavaScript Page/Logic 模块；它不会在 Read the Docs 内执行 Python 网络服务器。其 Python 源代码显示等效的创作声明。

对于 Python 端点、文件系统功能和需要实时 Python 主机的示例，请使用本地 Python 库。浏览器 Worker 可以执行其自己导出的 JavaScript 处理程序；它不提供密钥存储或数据库连接。

## 使用库

在导航树中选择一个课程。 **示例** 显示运行中的页面；
**说明** 描述要尝试的内容。 **代码** 显示创作源。将其选项卡标签拖出条带以在浮动窗口中读取源。在 **设置 → 外观 → 样式**, 中比较标准、蓝图和枕头样式。更改基础主题会保留您输入的数据。

关闭区域或更改选项卡会根据所有者容器的契约保留控件。应用保存/取消语义仍然是应用逻辑。

## 查找组件或扩展框架

请参阅 [功能覆盖清单](../../../docs/035-feature-coverage.md) 了解课程教授的内容、仅使用的内容以及仍然缺失的内容。目录中的存在不能证明示例简单或完全测试过。

- [小部件和参数参考](https://gramlot.readthedocs.io/en/latest/docs/public/345-widget-reference.html): 声明、默认值、绑定和集合。
- [组件和集合](https://gramlot.readthedocs.io/en/latest/docs/public/340-components-and-collections-guide.html): JS 定义、生成的 Python 描述符、资源和重写。
- [菜单、工具栏、框架和窗口](https://gramlot.readthedocs.io/en/latest/docs/public/350-menus-toolbars-and-windows.html): 共享命令和窗口组合。
- [主题和 CSS](https://gramlot.readthedocs.io/en/latest/docs/public/096-themes-and-css.html): 密度、调色板、标签和共享令牌。

将本地安装与本手册进行比较时，请使用匹配的核心、示例和主机包。历史工程记录不是学习路径。

## 设置和使用

该 [Python 服务器手册](https://gramlot-py-server.readthedocs.io/en/latest/)
》和《 [JavaScript 服务器手册](https://gramlot-js-server.readthedocs.io/en/latest/)
》拥有安装和启动。此包提供页面、库和目录，并依赖于 Gramlot 核心；它不包含 Web 服务器。

每个常见课程都有 `.py`, `.js` 和 `.md` 文件以及可选的 `.css`。JavaScript 模块导出 Page 和 Logic；Python 页面重用浏览器 Logic。端点、远程片段和命名方法遵循共享的 Gramlot 契约。

## 当前教学限制

这些示例是学习工具，而非完整的商业应用程序。它们不提供登录策略、数据库持久化或记录/表单框架。请检查该课程的端点要求和所选环境。内联 JavaScript 示例还需要兼容的 CSP；仅限命名逻辑的部署必须使用命名逻辑，而不是简单启用内联执行。
