import React,{useState,useEffect} from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {ChevronLeft,ChevronRight} from 'lucide-react'
const scenes=[['暮光','DUSK','#452676','#ff9454'],['晴湾','COAST','#1f60b0','#a9dfec'],['松林','FOREST','#054750','#a5d8b9']]
export default function Gallery(){
 const [ref,api]=useEmblaCarousel({loop:true}),[page,set]=useState(0)
 useEffect(()=>{if(!api)return;const sync=()=>set(api.selectedScrollSnap());api.on('select',sync);return()=>api.off('select',sync)},[api])
 return <div className="card gallery"><div ref={ref} style={{overflow:'hidden',borderRadius:9}}><div className="frames">{scenes.map(([name,title,dark,light],i)=><div key={title} className="slide" aria-hidden={i!==page} style={{background:'linear-gradient('+dark+','+light+')'}}><small>0{i+1} / {title}</small><h2>{name}</h2><svg viewBox="0 0 640 330" preserveAspectRatio="xMidYMid slice" role="img" aria-label={name+'山景插画'}><circle cx={450-i*36} cy={146-i*12} r="62" fill="#fff1bd"/><g fill={dark}><path opacity=".4" d="M0 205Q100 156 229 212T492 175T660 195V340H0Z"/><path opacity=".7" d="M0 211L72 160 190 211 287 193 362 238 595 164 660 202V332H0Z"/><path d="M0 215Q161 290 280 262T660 211V332H0Z"/></g></svg></div>)}</div></div>
 <div className="between"><button aria-label="上一张" onClick={()=>api?.scrollPrev()}><ChevronLeft/></button><div className="line">{scenes.map(([name],i)=><button className="dot" key={i} aria-label={'查看'+name} aria-pressed={i===page} onClick={()=>api?.scrollTo(i)}/>)}</div><button aria-label="下一张" onClick={()=>api?.scrollNext()}><ChevronRight/></button></div></div>
}