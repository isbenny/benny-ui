[![Benny UI · 打开在线体验](media/title.svg)](https://isbenny.github.io/benny-ui/)

# 先试组件，再把页面需求交给 AI

想让 AI 写出能筛选日期、跨页勾选、展示趋势的后台？在 **Benny UI** 里试用 11 个 React 组件与布局示例，勾选需要的交互，复制包含包名、参考链接和验收条件的提示词。

[**在线体验 ↗**](https://isbenny.github.io/benny-ui/)　·　[试试数据表格](https://isbenny.github.io/benny-ui/#09)　·　[组件索引](Benny-UI-Index.md)　·　[提示词规则](src/catalog.js)

[![Benny UI 桌面截图，左侧挑选组件，中间操作看板，底部编辑需求并复制提示词](https://raw.githubusercontent.com/isbenny/benny-ui/gh-pages/preview.png)](https://isbenny.github.io/benny-ui/)

**先试一个运营看板**　选「后台布局」「日期选择」「数据表格」，把用途改成「按日期查看各班到课率」，复制后检查提示词里有哪些组件和交互要求。

[手机界面](https://raw.githubusercontent.com/isbenny/benny-ui/gh-pages/mobile.png) · [2,048 种选择组合测试](tests/catalog.test.mjs) · [构建与验收](https://github.com/isbenny/benny-ui/actions/workflows/pages.yml)

## 如何使用

1. 点左侧名称试用，或按 `/` 搜索编号、中文名称和包名。手机上点「组件列表」。
2. 勾选要用的组件。首次访问预选「后台布局、数字滚动、数据表格」，预览其他组件时保留当前组合。
3. 打开「编辑需求」，输入页面用途，选择视觉风格。也可以套用运营看板、企业后台、视频编辑台、学员登录、案例中心 5 个组合。
4. 点击「复制提示词」，粘贴给 Codex 等编程助手。提示词包含具体组件名、包名、参考链接、交互要求与验收条件，接收方无需访问本仓库。

> 例如，选择 00、04、07、09、10，输入「做一个在线教育运营看板。按日期筛选到课率，展示每个班级的作业完成率，解释指标计算口径」。

## 交互预览

| 编号 | 直接试用 | 体验内容 |
| --- | --- | --- |
| 00 | [BoardUI](https://isbenny.github.io/benny-ui/#00) | 切换统计周期，查看访问趋势 |
| 01 | [Sonner](https://isbenny.github.io/benny-ui/#01) | 成功、通知、失败和加载反馈 |
| 02 | [cmdk](https://isbenny.github.io/benny-ui/#02) | 键盘搜索、方向键导航和回车确认 |
| 03 | [Input OTP](https://isbenny.github.io/benny-ui/#03) | 六位输入与整段粘贴 |
| 04 | [NumberFlow](https://isbenny.github.io/benny-ui/#04) | 改变金额并观察过渡效果 |
| 05 | [Embla Carousel](https://isbenny.github.io/benny-ui/#05) | 拖动、轻扫和按钮切换 |
| 06 | [dnd kit](https://isbenny.github.io/benny-ui/#06) | 手柄拖拽和上下移动 |
| 07 | [React DayPicker](https://isbenny.github.io/benny-ui/#07) | 选择日期范围，跨月切换 |
| 08 | [React Dropzone](https://isbenny.github.io/benny-ui/#08) | 拖放文件，查看大小与数量校验 |
| 09 | [TanStack Table](https://isbenny.github.io/benny-ui/#09) | 搜索、排序、分页与跨页勾选 |
| 10 | [Floating UI](https://isbenny.github.io/benny-ui/#10) | 鼠标悬停、点击和键盘聚焦 |

## 示例数据与隐私

浏览器本地只保存勾选编号。示例采用演示数据，文件仅显示名称和大小，验证码仅体验输入。请勿填写真实验证码。页面需求在浏览器内组合，不调用模型服务，刷新后需要重新填写。浏览器限制剪贴板时可手动复制。

## 本地开发

使用 Node.js 24 和 npm。

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

新增条目时保留已有编号。在 [组件目录](./src/catalog.js) 添加规格，在 [示例目录](./src/demos/) 写独立预览，在 [应用入口](./src/main.jsx) 注册图标和懒加载组件，同步索引和测试。推送到 main 后，GitHub Actions 在 Chrome 验证桌面和手机宽度的交互，发布可直接托管的 gh-pages 分支。

## 来源

00 采用原创图表，计数动效改编自 [BoardUI 免费开源看板](https://github.com/BoardUI/boardui)，保留 [MIT 声明](./public/BoardUI-LICENSE.txt)。01–10 使用各上游 React 包，来源见[索引](./Benny-UI-Index.md)。各组件的代码和商标归原作者或权利人所有。

## 想加入其他组件？

[推荐一个组件](https://github.com/isbenny/benny-ui/issues/new)时，带上项目链接、希望预览的交互和使用场景。如果你经常给 AI 写页面需求，欢迎点 **Star** 收藏这个选型工具。

[更多作品](https://github.com/isbenny) · React component playground and prompt builder for AI coding assistants.
