# Benny 的组件库索引

React 页面选型 · 2026-12-24 · 按编号、中文名或库名点选

> **直接发给 AI**　读取我的组件库索引，用 **00 + 04 + 07 + 09 + 10** 做向唯课堂运营看板。顶部按日期筛选，中间展示报名人数与到课率，下面按班级排序。指标旁解释计算口径，切换日期时同步更新数字和表格。

## 快速点选

**00　[BoardUI](https://www.boardui.com/zh-hans/getting-started)　企业后台与工作台**

用 [Dashboard 模板](https://www.boardui.com/zh-hans/templates/dashboard) 确定导航、内容分区、表单和表格的视觉样式。需要特定交互时，再从下面点选。已有项目优先沿用现成组件和主题，使用模板源码前核对项目授权。

| 编号 | 中文点名 | 项目与源码 | React 包名 | 适合用在 |
| --- | --- | --- | --- | --- |
| 01 | 消息提示 / 消息弹窗 | [Sonner](https://github.com/emilkowalski/sonner) | `sonner` | 保存成功、导入失败、操作撤销 |
| 02 | 搜索面板 / 命令菜单 | [cmdk](https://github.com/dip/cmdk) | `cmdk` | 按 ⌘K 或 Ctrl+K 查课程、跳页面、执行快捷操作 |
| 03 | 验证码输入 | [Input OTP](https://github.com/guilhermerodz/input-otp) | `input-otp` | 登录时分格输入、整段粘贴一次性验证码 |
| 04 | 数字滚动 | [NumberFlow](https://github.com/barvian/number-flow) | `@number-flow/react` | 日期切换后平滑更新人数、金额、百分比 |
| 05 | 轮播图 / 滑动画廊 | [Embla Carousel](https://github.com/davidjerleke/embla-carousel) | `embla-carousel-react` | 滑动查看课程封面、案例截图、图文预览 |
| 06 | 拖拽排序 | [dnd kit](https://github.com/clauderic/dnd-kit) | `@dnd-kit/react` | 拖动课程章节、视频分镜、发布队列 |
| 07 | 日历 / 日期范围 | [React DayPicker](https://github.com/gpbl/react-day-picker) | `@daypicker/react` | 选择排课日期、报表起止日、禁选日期 |
| 08 | 文件上传 / 拖放选取 | [React Dropzone](https://github.com/react-dropzone/react-dropzone) | `react-dropzone` | 拖入课件、录播视频、Excel 文件并校验格式 |
| 09 | 数据表格 | [TanStack Table](https://github.com/TanStack/table) | `@tanstack/react-table` | 筛选、排序、分页、勾选多行、控制列显隐 |
| 10 | 气泡提示 / 浮层定位 | [Floating UI](https://github.com/floating-ui/floating-ui) | `@floating-ui/react` | 解释指标、图标提示、让浮层避开屏幕边缘 |

## 常用组合

| 想做的页面 | 直接点名 | 可以复制的需求 |
| --- | --- | --- |
| 企业管理后台 | 00 + 02 + 07 + 09 + 01 | 用快捷键搜索客户，按跟进日期筛选列表，保存后提示结果。 |
| GEO 视频编辑台 | 00 + 08 + 06 + 05 + 01 | 拖入素材，调整分镜顺序，滑动预览各平台封面，保存草稿后提示结果。 |
| 学员登录页 | 03 + 01 | 支持一次粘贴完整验证码，错误原因显示在输入框下方，验证成功后提示。 |
| 企业案例中心 | 05 + 10 | 支持左右滑动看产品截图，鼠标悬停或键盘聚焦时显示功能说明。 |

## 交给 AI 时一起说明

> 按我点的编号实现，先检查现有技术栈、组件和依赖版本，能复用就复用。只引入本页缺少的部分。提供键盘操作、移动端适配和必要的加载、空数据、失败状态。没有接口时明确标注演示数据，成功提示以实际操作结果为准。

- **03 和 08** 分别处理验证码输入和文件选取。发送与校验验证码、上传与保存文件需要对应服务。
- **06 和 07** 新项目可参考 [dnd kit React](https://dndkit.com/react/quickstart) 的 `@dnd-kit/react/sortable` 导入路径和 [DayPicker v10](https://daypicker.dev/upgrading) 的包名。旧项目如已使用 `@dnd-kit/core`、`@dnd-kit/sortable` 或 `react-day-picker`，沿用对应版本的 API。
- **09 和 10** 分别提供表格逻辑和浮层定位、交互能力。外观跟随项目主题，表格的服务端分页需对接数据接口。
- **02** 的[原仓库链接](https://github.com/pacocoursey/cmdk)已跳转至表中的新地址，包名仍为 `cmdk`。

后续新增组件从 **11** 开始编号，保留已有编号，方便复用旧指令。
