import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {toast,Toaster} from 'sonner'
import {BookOpen,ArrowUpRight,Search,Github,LayoutPanelTop,Bell,Shield,TrendingUp,Image,Menu,Calendar,Upload,Table2,MessageCircle,Eye,Monitor,Smartphone,RotateCw,Pencil,Copy,X,Check,ListFilter,Plus,ChevronLeft,ChevronRight} from 'lucide-react'
import {catalog,recipes,buildPrompt} from './catalog'
import Board from './demos/Board'
import './style.css'

const icons=[LayoutPanelTop,Bell,Search,Shield,TrendingUp,Image,Menu,Calendar,Upload,Table2,MessageCircle]
const examples=[Board,...['Notifications','Commands','Otp','Numbers','Gallery','Sort','Calendar','Files','Table','Tips'].map(name=>React.lazy(()=>import(`./demos/${name}.jsx`)))]
const repo='https://github.com/isbenny/benny-ui'
const styles=['沿用项目现有设计，新项目采用简洁现代风格','企业后台，紧凑布局与清晰分区','Apple 风格，留白与细腻层次','极简黑白，高对比文字','像素风，清晰网格与像素图标','深色模式，低眩光背景']
const key='benny-ui.selection.v1'
function init(){try{const s=JSON.parse(localStorage.getItem(key));if(Array.isArray(s))return catalog.filter(c=>s.includes(c.id)).map(c=>c.id)}catch{}return recipes[0].ids}
function current(){return catalog.find(c=>c.id===location.hash.slice(1))??catalog[0]}
function Modal({title,close,children}){
 const ref=useRef()
 useEffect(()=>{const d=ref.current;d.showModal();return ()=>d.close()},[])
 return <dialog aria-label={title} ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}><div className="sheet"><div className="between"><h2>{title}</h2><button aria-label="关闭" onClick={close}><X/></button></div>{children}</div></dialog>
}
class Boundary extends React.Component{
 state={error:false}
 static getDerivedStateFromError(){return {error:true}}
 render(){return this.state.error?<button className="btn" onClick={()=>location.reload()}>组件加载失败，重新载入</button>:this.props.children}
}
function App(){
 const [active,setActive]=useState(current),[ids,setIds]=useState(init),[search,setSearch]=useState(''),[mode,setMode]=useState(''),[mobile,setMobile]=useState(false),[version,setVersion]=useState(0),[goal,setGoal]=useState(''),[style,setStyle]=useState(styles[0])
 const selected=catalog.filter(c=>ids.includes(c.id))
 const visible=catalog.filter(c=>[c.name,c.id,c.title,c.keywords,c.pkg].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
 const all=visible.length>0&&visible.every(c=>ids.includes(c.id))
 const Preview=examples[+active.id]
 const prompt=buildPrompt(ids,goal,style)
 const close=()=>setMode('')
 const toggle=id=>setIds(ids.includes(id)?ids.filter(x=>x!==id):[...ids,id])
 function preview(c){location.hash=c.id;setActive(c);close();toast.dismiss();document.querySelector('main').scrollTop=0}
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(ids))}catch{}},[ids])
 useEffect(()=>{
 const change=()=>setActive(current())
 const focus=e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();if(matchMedia('(max-width:800px)').matches)setMode('pick');requestAnimationFrame(()=>(document.querySelector('dialog input[type=search]')||document.querySelector('aside input[type=search]'))?.focus())}}
 addEventListener('hashchange',change);addEventListener('keydown',focus)
 return ()=>{removeEventListener('hashchange',change);removeEventListener('keydown',focus)}
 },[])
 async function copy(){try{await navigator.clipboard.writeText(prompt);close();toast.success('已复制 '+ids.length+' 项组件的提示词')}catch{setMode('manual')}}
 const copyBtn=<button className="btn primary" disabled={!ids.length} onClick={copy}><Copy/>复制提示词</button>
 const chips=selected.map(c=><button key={c.id} className="chip" aria-label={'移除 '+c.name} onClick={()=>toggle(c.id)}>{c.name}<X/></button>)
 const list=<><label className="search"><Search/><input type="search" placeholder="搜索组件..." aria-label="搜索组件" value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&visible.length)preview(visible[0])}}/>{!search&&<kbd>/</kbd>}</label>
 <div className="between listTitle"><b>组件列表　<span>{visible.length}</span></b><button className="text" disabled={!visible.length} onClick={()=>setIds(all?ids.filter(id=>!visible.some(c=>c.id===id)):[...new Set([...ids,...visible.map(c=>c.id)])])}>{all?'取消全选':'全选'}</button></div>
 <div>{visible.map(c=>{const I=icons[+c.id];return <div key={c.id} className={'row '+(c===active?'active':'')}>
 <button title={c.name} aria-current={c===active} onClick={()=>preview(c)}><I/>{c.title}<small>{c.id}</small></button>
 <label><input type="checkbox" aria-label={'选择'+c.title} checked={ids.includes(c.id)} onChange={()=>toggle(c.id)}/></label></div>})}
 {!visible.length&&<button className="text" onClick={()=>setSearch('')}>未找到组件，清除搜索</button>}</div></>
 return <>
 <header><img width="33" src="./mark.svg" alt=""/><strong>Benny UI</strong><b>组件实验室</b>
 <button aria-label="使用说明" onClick={()=>setMode('help')}><BookOpen/><span>使用说明</span></button><a aria-label="GitHub 仓库" href={repo} target="_blank" rel="noreferrer"><Github/><span>GitHub <ArrowUpRight size={15}/></span></a></header>
 <aside>{list}</aside>
 <main>
 <div className="mobile between"><button className="btn" onClick={()=>setMode('pick')}><ListFilter/>组件列表 · {active.id}</button><div className="line"><button aria-label="上一个组件" onClick={()=>preview(catalog[(+active.id+10)%11])}><ChevronLeft/></button><button aria-label="下一个组件" onClick={()=>preview(catalog[(+active.id+1)%11])}><ChevronRight/></button></div></div>
 <div className="intro"><h1>{active.name} <span>{active.title}</span></h1><p>{active.description}</p><a className="btn" href={active.url} target="_blank" rel="noreferrer" aria-label="官方文档"><BookOpen/><span>官方文档</span><ArrowUpRight size={15}/></a></div>
 <section><div className="tools line"><Eye/><b>交互预览</b>
 <div className="seg line"><button aria-label="桌面预览" aria-pressed={!mobile} onClick={()=>setMobile(false)}><Monitor/></button><button aria-label="手机预览" aria-pressed={mobile} onClick={()=>setMobile(true)}><Smartphone/></button></div>
 <button className="mobile text" onClick={()=>toggle(active.id)}>{ids.includes(active.id)?<><Check/>已选</>:<><Plus/>加入</>}</button>
 <button title="重置当前预览" aria-label="重置当前预览" onClick={()=>{toast.dismiss();setVersion(n=>n+1)}}><RotateCw/></button></div>
 <div className="stage"><div className={'preview '+(mobile?'phone':'')}><Boundary key={active.id+':'+version}><React.Suspense fallback={<p>载入预览中…</p>}><Preview/></React.Suspense></Boundary></div></div></section></main>
 <footer><button className="count" onClick={()=>setMode('edit')}>已选 {ids.length} 项</button><div className="tags line">{chips.length?chips:'勾选组件后即可复制'}</div><button className="btn edit" onClick={()=>setMode('edit')}><Pencil/>编辑需求</button>{copyBtn}</footer>
 {mode==='pick'&&<Modal title="选择组件" close={close}>{list}<button className="btn primary done" onClick={close}>完成 · 已选 {ids.length} 项</button></Modal>}
 {mode==='help'&&<Modal title="使用说明" close={close}><h3>1　点击名称试用</h3><p>按 / 搜索中英文名、编号或包名。点击左侧名称切换预览，手机上点「组件列表」。预览工具栏可重置示例。</p><h3>2　勾选组件</h3><p>首次访问预选 3 个运营看板组件。切换预览不会改变勾选结果。点击标签移除，或进入「编辑需求」清空选择、套用组合。</p><h3>3　复制提示词</h3><p>输入可选的页面用途，指定风格，然后复制给 AI 编程助手。</p><p>浏览器仅保存选中的组件编号。示例采用演示数据，文件和输入内容不上传。</p><div className="line"><a className="text" href={repo+'/blob/main/Benny-UI-Index.md'} target="_blank" rel="noreferrer">组件索引 ↗</a><a className="text" href="./BoardUI-LICENSE.txt" target="_blank" rel="noreferrer">BoardUI MIT ↗</a></div></Modal>}
 {mode==='edit'&&<Modal title="编辑需求" close={close}>
 <b>常用组合 · 替换当前选择</b><div className="wrap">{recipes.map(r=><button key={r.name} className="mini" onClick={()=>{setIds(r.ids);if(!goal.trim()||recipes.some(i=>i.goal===goal))setGoal(r.goal)}}>{r.name}</button>)}</div>
 <div className="between"><b>已选 {ids.length} 项</b><button className="text" onClick={()=>setIds([])}>清空选择</button></div>
 <div className="wrap">{chips.length?chips:'请选择组合，或返回列表勾选组件'}</div>
 <label className="field">页面需求<textarea value={goal} placeholder="例如，做一个教育运营后台，按班级查看到课率与作业完成率。" onChange={e=>setGoal(e.target.value)}/></label>
 <label className="field">视觉风格<select value={style} onChange={e=>setStyle(e.target.value)}>{styles.map(s=><option key={s}>{s}</option>)}</select></label>
 <label className="field">提示词预览<textarea className="output" readOnly value={prompt}/></label>
 <div className="line end"><button className="btn" onClick={close}>返回预览</button>{copyBtn}</div></Modal>}
 {mode==='manual'&&<Modal title="请手动复制" close={close}><p>当前浏览器限制剪贴板访问，请长按或使用 ⌘C / Ctrl+C 复制下方内容。</p><textarea className="output" readOnly value={prompt} ref={el=>{if(el)requestAnimationFrame(()=>el.select())}}/></Modal>}
 <Toaster position="top-center" closeButton richColors/></>
}
createRoot(document.getElementById('root')).render(<App/>)