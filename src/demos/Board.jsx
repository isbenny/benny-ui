import React,{useState} from 'react'
import {Calendar,ChevronDown,ArrowUp} from 'lucide-react'
import {useCountUp} from './use-count-up'
const week=[2700,2050,4440,2920,4280,5100,3370]
const samples=[1320,2310,3900,3520,2930,4020,2900,3460,4750,4030,3160,2480,3740,4560,2370,1900,3100,2040,3280,2650,3650,3200,4750,1140,...week]
function Metric({title,value,delta,pct}){
 const n=useCountUp(value)
 return <div><span>{title}</span><strong>{pct?(n/10).toFixed(1)+'%':n.toLocaleString('en-US')}</strong><div className="line trend"><ArrowUp size={15}/>+{delta}<span>较上期</span></div></div>
}
function Plot({data}){
 const [pos,pick]=useState(Math.floor((data.length-1)*.75))
 const x=i=>i/(data.length-1)*760,y=n=>206-n/6000*206
 const d=data.reduce((s,n,i)=>i?s+' C'+(x(i-1)+x(i))/2+' '+y(data[i-1])+' '+(x(i-1)+x(i))/2+' '+y(n)+' '+x(i)+' '+y(n):'M0 '+y(n),'')
 const day=i=>new Date(Date.UTC(2026,0,15-data.length+i)).toISOString().slice(5,10)
 return <div className="plot">
 <div className="axis">{Array.from({length:7},(_,i)=><span key={i}>{((6-i)*1000).toLocaleString('en-US')}</span>)}</div>
 <div className="graph" aria-label="访问量趋势，含区间前一日" role="slider" aria-valuenow={pos} aria-valuemin={0} aria-valuemax={data.length-1} aria-valuetext={day(pos)+' '+data[pos]} tabIndex={0} onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))pick(Math.min(data.length-1,Math.max(0,pos+(e.key==='ArrowRight'?1:-1))))}} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();const i=Math.round((e.clientX-r.left)/r.width*(data.length-1));pick(Math.max(0,Math.min(data.length-1,i)))}}>
 <svg viewBox="0 0 760 206" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="area" x2="0" y2="1"><stop stopColor="#8051ff" stopOpacity=".32"/><stop offset="100%" stopColor="#8051ff" stopOpacity=".04"/></linearGradient></defs><path d={d+' L760 206 L0 206Z'} fill="url(#area)"/><path d={d} fill="none" stroke="#6839fc" strokeWidth="3" vectorEffect="non-scaling-stroke"/></svg>
 <div className="cursor" style={{left:x(pos)/7.6+'%',top:y(data[pos])/2.06+'%'}}><span>{data[pos].toLocaleString('en-US')}</span></div>
 <div className="ticks">{Array.from({length:8},(_,i)=><span key={i}>{day(Math.round(i*(data.length-1)/7))}</span>)}</div>
 </div></div>
}
export default function Board(){
 const [index,set]=useState(0),days=[7,14,30][index],data=samples.slice(-days-1)
 return <div className="card board"><div className="between head"><h2>数据概览</h2><label className="line"><Calendar size={16}/><select aria-label="统计周期" value={index} onChange={e=>set(+e.target.value)}>{[7,14,30].map((n,i)=><option key={n} value={i}>近 {n} 天</option>)}</select><ChevronDown size={16}/></label></div>
 <div className="metrics"><Metric title="访问量" value={data.slice(1).reduce((a,b)=>a+b,0)} delta={['12.6%','9.1%','6.4%'][index]}/><Metric title="活跃用户" value={[3420,6270,12450][index]} delta={['8.9%','7.2%','5.7%'][index]}/><Metric title="转化率" value={[68,62,59][index]} delta={['1.4 pp','0.6 pp','0.8 pp'][index]} pct/></div>
 <Plot data={data} key={index}/></div>
}