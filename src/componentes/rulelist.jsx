// src/components/RuleList.jsx
import React from 'react'
import RuleCard from './relucard'

export default function RuleList({ rules = [], onToggleCompliant = () => {} }){
  return (
    <div className="grid" role="list" aria-label="Lista de normas">
      {rules.map(rule => (
        <div key={rule.id} role="listitem">
          <RuleCard rule={rule} onToggle={(id, isCompliant) => onToggleCompliant(id, isCompliant)}>
            {/* contenido flexible: por ejemplo un tip */}
            <div style={{marginTop:8, fontSize:13, color:'var(--muted)'}}>Tip: revisa las evidencias asociadas en la plataforma.</div>
          </RuleCard>
        </div>
      ))}
    </div>
  )
}
