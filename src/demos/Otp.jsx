import React,{useState} from 'react'
import {OTPInput,REGEXP_ONLY_DIGITS} from 'input-otp'
export default function Otp(){
 const [value,set]=useState('')
 return <div className="card demo"><h2>输入验证码</h2><p>仅体验输入效果，不发送验证。</p>
 <OTPInput value={value} onChange={set} pattern={REGEXP_ONLY_DIGITS} maxLength={6} aria-label="示例数字" autoComplete="off" containerClassName="otp" render={({slots})=><>{slots.map((s,i)=><span className={s.isActive?'focus':''} key={i}>{s.char}</span>)}</>}/>
 <div className="between"><p>{value.length===6?'输入完成':value.length+' / 6'}</p><button className="text" onClick={()=>set(value?'':'246810')}>{value?'清空':'填入示例'}</button></div></div>
}