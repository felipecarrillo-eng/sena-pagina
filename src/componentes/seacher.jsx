// src/components/SearchBar.jsx
import React from 'react'

export default function SearchBar({ value, onChange }){
  return (
    <label aria-label="Buscar normas" style={{display:'flex', alignItems:'center', gap:8}}>
      <span className="sr-only" style={{position:'absolute', width:1, height:1, padding:0, margin:-1, overflow:'hidden', clip:'rect(0,0,0,0)', whiteSpace:'nowrap', border:0}}>Buscar</span>
      <input
        className="input"
        type="search"
        placeholder="Buscar por título o categoría..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Buscar normas por texto"
      />
    </label>
  )
}
