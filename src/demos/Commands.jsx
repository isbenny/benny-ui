import React,{useRef,useEffect,useState} from 'react'
import {Command} from 'cmdk'
import {Search,Plus,FolderOpen,LayoutPanelTop,Settings,Users} from 'lucide-react'
const data=[['新建页面',Plus],['打开项目',FolderOpen],['数据概览',LayoutPanelTop],['团队成员',Users],['偏好设置',Settings]]
export default function Commands(){
 const [chosen,set]=useState(''),ref=useRef()
 useEffect(()=>{const key=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();ref.current.focus()}};addEventListener('keydown',key);return()=>removeEventListener('keydown',key)},[])
 return <Command className="card cmd" label="示例命令" loop><div className="search"><Search/><Command.Input ref={ref} placeholder="搜索操作或页面…"/><kbd>⌘ K</kbd></div><Command.List><Command.Empty>未找到匹配项</Command.Empty>{data.map(([name,I])=><Command.Item key={name} value={name} onSelect={()=>set(name)}><I/>{name}</Command.Item>)}</Command.List><p role="status">{chosen?'已选择示例命令 · '+chosen:'↑ ↓ 选择　↵ 确认　⌘ K / Ctrl K 聚焦'}</p></Command>
}