// src/components/CompliantCounter.jsx
import React from 'react'

export default function CompliantCounter({ count, total }){
  return (
    <div style={{marginLeft:'auto', display:'flex', alignItems:'center', gap:8}}>
      <div aria-live="polite">
        <strong>{count}</strong> / {total} cumplidas
      </div>
    </div>
  )
}
