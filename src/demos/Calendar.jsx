import React,{useState} from 'react'
import {DayPicker} from '@daypicker/react'
import {zhCN} from '@daypicker/react/locale'
import '@daypicker/react/style.css'
const day=d=>d?d.toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'}):'选择结束日'
export default function Calendar(){const [range,set]=useState();return <div className="card cal"><DayPicker locale={zhCN} weekStartsOn={1} mode="range" selected={range} onSelect={set} resetOnSelect/><div className="between"><p>{range?.from?day(range.from)+' — '+day(range.to):'请选择起止日期'}</p><button className="text" disabled={!range} onClick={()=>set(undefined)}>清空</button></div></div>}