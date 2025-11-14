// src/components/CategoryFilter.jsx
import React from 'react'

export default function CategoryFilter({ categories, value, onChange }){
  return (
    <label>
      <select
        className="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filtrar por categoría"
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </label>
  )
}
