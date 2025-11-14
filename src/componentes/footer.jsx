// src/components/Footer.jsx
import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div>Proyecto de ejemplo — Reglamento SENA • Hecho con React</div>
      <div style={{marginTop:6}}>
        <a href="#" style={{color:'var(--accent)', textDecoration:'none'}}>Enlaces útiles</a>
      </div>
    </footer>
  )
}
