import React,{useState} from 'react'
import {DragDropProvider} from '@dnd-kit/react'
import {useSortable,isSortable} from '@dnd-kit/react/sortable'
import {GripVertical,ArrowUp,ArrowDown} from 'lucide-react'
function Item({name,index,move}){
 const {ref,handleRef}=useSortable({id:name,index})
 return <div ref={ref} className="step line"><button aria-label={'拖动'+name} ref={handleRef} style={{touchAction:'none',cursor:'grab'}}><GripVertical/></button><b>{name}</b><button aria-label={'上移'+name} disabled={index===0} onClick={()=>move(index,index-1)}><ArrowUp/></button><button aria-label={'下移'+name} disabled={index===3} onClick={()=>move(index,index+1)}><ArrowDown/></button></div>
}
export default function Sort(){
 const [rows,set]=useState(['需求分析','原型设计','前端开发','测试与发布'])
 function move(from,to){set(list=>{const a=[...list];a.splice(to,0,...a.splice(from,1));return a})}
 return <div className="card demo"><h2>项目流程</h2><DragDropProvider onDragEnd={e=>{const {source}=e.operation;if(!e.canceled&&isSortable(source))move(source.initialIndex,source.index)}}>{rows.map((name,index)=><Item key={name} {...{name,index,move}}/>)}</DragDropProvider></div>
}