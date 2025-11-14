// src/components/ProgressBar.jsx
import React from 'react'

export default function ProgressBar({ count, total }){
  const pct = total === 0 ? 0 : Math.round((count / total) * 100)
  return (
    <div aria-hidden="false" style={{marginTop:12, marginBottom:12}}>
      <div style={{height:10, background:'#e6eef8', borderRadius:8, overflow:'hidden'}}>
        <div style={{height:10, width:`${pct}%`, background:'#10b981', transition:'width .2s'}} />
      </div>
      <div style={{fontSize:12, color:'var(--muted)', marginTop:6}} aria-live="polite">
        {pct}% cumplido
      </div>
    </div>
  )
}
