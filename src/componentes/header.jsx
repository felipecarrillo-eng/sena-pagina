// src/components/Header.jsx
import React from 'react'

export default function Header({ title, subtitle }){
  return (
    <header className="header">
      <div className="card">
        <h1 style={{margin:0}}>{title}</h1>
        <p style={{marginTop:6, color:'var(--muted)'}}>{subtitle}</p>
      </div>
    </header>
  )
}
