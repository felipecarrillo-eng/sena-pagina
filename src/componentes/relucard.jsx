// src/components/RuleCard.jsx
import React, { useState } from 'react'

export default function RuleCard({ rule, onToggle, children }){
  // estado local de la tarjeta (según requisito)
  const [isCompliant, setIsCompliant] = useState(false)

  function handleToggle(){
    const next = !isCompliant
    setIsCompliant(next)
    if (typeof onToggle === 'function') onToggle(rule.id, next)
  }

  return (
    <article className="rule-card card" aria-labelledby={`r-${rule.id}-title`}>
      <div className="rule-info">
        <div className="rule-meta">{rule.category}</div>
        <h3 id={`r-${rule.id}-title`} style={{margin:'0 0 6px 0'}}>{rule.title}</h3>
        <p style={{margin:0, color:'var(--muted)'}}>{rule.description}</p>
        {children}
      </div>

      <div style={{display:'flex', flexDirection:'column', gap:8, alignItems:'flex-end'}}>
        <button
          className="btn btn-complaint"
          onClick={handleToggle}
          aria-pressed={isCompliant}
          aria-label={isCompliant ? `Marcar como pendiente: ${rule.title}` : `Marcar como compliant: ${rule.title}`}
        >
          {isCompliant ? 'Compliant ✅' : 'Marcar'}
        </button>
        <div style={{fontSize:12, color:'var(--muted)'}}>{isCompliant ? 'Estado: cumplida' : 'Estado: pendiente'}</div>
      </div>
    </article>
  )
}
