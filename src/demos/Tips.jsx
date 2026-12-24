import React,{useState} from 'react'
import {autoUpdate,flip,shift,offset,useFloating,useHover,useFocus,useDismiss,useRole,useClick,useInteractions,FloatingPortal} from '@floating-ui/react'
import {Bookmark,Send,Link,Download} from 'lucide-react'
function Tip({label,Icon}){
 const [open,setOpen]=useState(false)
 const {refs,floatingStyles,context}=useFloating({open,onOpenChange:setOpen,whileElementsMounted:autoUpdate,placement:'top',middleware:[offset(10),flip(),shift({padding:10})]})
 const {getReferenceProps,getFloatingProps}=useInteractions([useHover(context,{move:false}),useFocus(context),useClick(context,{ignoreMouse:true}),useDismiss(context),useRole(context,{role:'tooltip'})])
 return <><button aria-label={label} ref={refs.setReference} {...getReferenceProps()}><Icon/></button>{open&&<FloatingPortal><div ref={refs.setFloating} style={floatingStyles} className="tip" {...getFloatingProps()}>{label}</div></FloatingPortal>}</>
}
export default function Tips(){return <div className="card tips line">{[['收藏页面',Bookmark],['复制链接',Link],['下载文件',Download],['发送给同事',Send]].map(([label,Icon])=><Tip key={label} {...{label,Icon}}/>)}</div>}