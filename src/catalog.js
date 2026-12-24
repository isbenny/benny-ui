export const catalog=[
  {
    "id": "00",
    "name": "BoardUI",
    "title": "后台布局",
    "pkg": "",
    "url": "https://www.boardui.com/zh-hans/getting-started",
    "description": "适用于管理后台、运营看板和数据工作台。",
    "spec": "使用 BoardUI 的导航、布局、字体和间距体系，按任务划分信息层级。优先使用免费组件，仅在已有授权时采用付费模板。",
    "keywords": "企业后台 仪表盘 图表 工作台"
  },
  {
    "id": "01",
    "name": "Sonner",
    "title": "消息提示",
    "pkg": "sonner",
    "url": "https://github.com/emilkowalski/sonner",
    "description": "点击按钮，在页面顶部查看不同的提示。",
    "spec": "使用全局 Toaster，异步操作用同一条消息更新加载、成功和失败状态，按真实返回结果显示。",
    "keywords": "消息弹窗 通知 toast"
  },
  {
    "id": "02",
    "name": "cmdk",
    "title": "搜索面板",
    "pkg": "cmdk",
    "url": "https://github.com/dip/cmdk",
    "description": "输入关键词，使用 ↑ ↓ 选择命令，回车确认。",
    "spec": "用命令菜单实现全局搜索，提供按钮与 ⌘K / Ctrl+K 快捷键，支持分组、方向键、回车、Esc 和无结果反馈。",
    "keywords": "命令菜单 快捷键"
  },
  {
    "id": "03",
    "name": "Input OTP",
    "title": "验证码",
    "pkg": "input-otp",
    "url": "https://github.com/guilhermerodz/input-otp",
    "description": "输入或粘贴 6 位示例数字，请勿输入真实验证码。",
    "spec": "实现分格验证码输入，支持整段粘贴、删除回退和错误反馈。发送与校验需接入后端。",
    "keywords": "登录 短信"
  },
  {
    "id": "04",
    "name": "NumberFlow",
    "title": "数字滚动",
    "pkg": "@number-flow/react",
    "url": "https://github.com/barvian/number-flow",
    "description": "切换金额，观察数字和小数位的平滑过渡。",
    "spec": "关键指标变化时平滑过渡，使用正确的单位、千分位和小数精度，保持列宽稳定并尊重减少动态效果偏好。",
    "keywords": "计数 动画 金额"
  },
  {
    "id": "05",
    "name": "Embla Carousel",
    "title": "轮播图",
    "pkg": "embla-carousel-react",
    "url": "https://github.com/davidjerleke/embla-carousel",
    "description": "拖动画面、轻扫或点击箭头翻页。",
    "spec": "支持触屏滑动、鼠标拖动、键盘、上下一张和页码指示，提供替代文本。",
    "keywords": "滑动 画廊 banner"
  },
  {
    "id": "06",
    "name": "dnd kit",
    "title": "拖拽排序",
    "pkg": "@dnd-kit/react",
    "url": "https://github.com/clauderic/dnd-kit",
    "description": "拖动左侧手柄，也可以点击上下箭头调整顺序。",
    "spec": "采用 @dnd-kit/react/sortable 手柄拖拽，使用稳定 ID，提供键盘与移动按钮，处理保存失败。旧项目沿用对应版本的 API。",
    "keywords": "看板 排序 拖动"
  },
  {
    "id": "07",
    "name": "React DayPicker",
    "title": "日期选择",
    "pkg": "@daypicker/react",
    "url": "https://github.com/gpbl/react-day-picker",
    "description": "依次选择起止日期，体验跨月筛选。",
    "spec": "使用中文日历，周一为每周起始，提供日期范围、跨月选择、清空和键盘操作，明确业务时区。",
    "keywords": "日历 日期范围 react-day-picker"
  },
  {
    "id": "08",
    "name": "React Dropzone",
    "title": "文件上传",
    "pkg": "react-dropzone",
    "url": "https://github.com/react-dropzone/react-dropzone",
    "description": "选择或拖入文件，只在本地显示信息，不会上传。",
    "spec": "提供拖放和点击选取，校验类型、大小、数量，列出文件及拒绝原因。区分选择与上传，接入真实接口后展示进度和重试。",
    "keywords": "文件选取 导入 拖放"
  },
  {
    "id": "09",
    "name": "TanStack Table",
    "title": "数据表格",
    "pkg": "@tanstack/react-table",
    "url": "https://github.com/TanStack/table",
    "description": "搜索渠道、点击列头排序，勾选记录后翻页。",
    "spec": "用无样式表格逻辑实现搜索、排序、分页和跨页勾选，使用稳定行 ID，明确服务端或客户端筛选规则。",
    "keywords": "列表 分页 筛选"
  },
  {
    "id": "10",
    "name": "Floating UI",
    "title": "气泡提示",
    "pkg": "@floating-ui/react",
    "url": "https://github.com/floating-ui/floating-ui",
    "description": "悬停、点击或聚焦图标，体验浮层定位。",
    "spec": "为图标和指标增加气泡提示，支持悬停、聚焦、触屏和 Esc 关闭，结合 offset、flip、shift 和 autoUpdate 避让边缘。",
    "keywords": "tooltip popover 浮层"
  }
]
export const recipes=[
 {name:'运营看板',ids:['00','04','09'],goal:'制作运营看板，顶部展示核心指标，下方按渠道比较数据，点击列头排序。'},
 {name:'企业后台',ids:['00','01','02','07','09'],goal:'制作客户管理后台。快捷搜索客户，按跟进日期筛选，批量更新负责人并提示结果。'},
 {name:'视频编辑台',ids:['00','01','05','06','08'],goal:'制作短视频编辑工作台。导入素材后拖拽调整分镜，滑动预览封面，保存草稿。'},
 {name:'学员登录',ids:['01','03'],goal:'制作学员登录页。验证手机号后填写短信验证码，支持粘贴，显示校验结果。'},
 {name:'案例中心',ids:['05','10'],goal:'制作企业案例中心。滑动浏览产品截图，聚焦功能图标时展示说明。'}
]
export function buildPrompt(ids,goal,style){
 const selected=catalog.filter(c=>ids.includes(c.id))
 if(!selected.length)return ''
 return ['请直接实现以下页面，交付可运行的代码。',goal.trim()||'结合当前项目的页面需求和业务流程，整合以下交互。','','视觉方向：'+style+'。保持清晰的信息层级、一致的间距与操作反馈。','','选用以下组件：',...selected.map(c=>c.id+' · '+c.name+'（'+c.title+'）'+(c.pkg?' · '+c.pkg:'')+'\n'+c.spec+'\n参考 '+c.url),'','交付要求：','先检查现有技术栈、组件和版本，优先复用，按需补充依赖。新项目默认 React + TypeScript。若技术栈不兼容，先说明适配方式。','适配桌面和手机，提供键盘交互、焦点、必要的加载、空数据、错误和重试状态。没有接口时标明演示数据并列出待接接口。','运行构建，验证关键交互，说明改动与测试结果。'].join('\n')
}
