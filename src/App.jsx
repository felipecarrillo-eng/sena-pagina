// src/App.jsx
import React, { useMemo, useState } from 'react'
import rulesData from './data/rules'
import Header from './componentes/header'
import SearchBar from './componentes/seacher'
import RuleList from './componentes/rulelist'
import CategoryFilter from './componentes/categorifilter'
import CompliantCounter from './componentes/compliantcounter'
import ProgressBar from './componentes/progressbar'
import Footer from './componentes/footer'

export default function App(){
  // estado global mínimo: texto búsqueda y contador global
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [globalCompliantCount, setGlobalCompliantCount] = useState(0)

  // categorías derivadas
  const categories = useMemo(() => {
    const s = new Set(rulesData.map(r => r.category))
    return ['All', ...Array.from(s)]
  }, [])

  // filtrado en tiempo real
  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase()
    return rulesData.filter(r => {
      const matchesCategory = selectedCategory === 'All' || r.category === selectedCategory
      const matchesText = !q || r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)
      return matchesCategory && matchesText
    })
  }, [searchText, selectedCategory])

  // callback para recibir toggles desde RuleCard (hijos)
  function handleToggleCompliant(ruleId, isNowCompliant){
    setGlobalCompliantCount(prev => {
      return isNowCompliant ? prev + 1 : Math.max(0, prev - 1)
    })
  }

  return (
    <div className="container">
      <Header title="Reglamento SENA" subtitle="Lista de normas y cumplimiento" />

      <div className="card">
        <div className="controls" role="region" aria-label="controles de filtrado">
          <SearchBar value={searchText} onChange={setSearchText} />
          <CategoryFilter
            categories={categories}
            value={selectedCategory}
            onChange={setSelectedCategory}
          />
          <CompliantCounter count={globalCompliantCount} total={rulesData.length} />
        </div>

        <ProgressBar count={globalCompliantCount} total={rulesData.length} />

        <RuleList rules={filtered} onToggleCompliant={handleToggleCompliant}>
          {/* Ejemplo de contenido flexible que podría inyectarse en cada tarjeta */}
        </RuleList>

        {filtered.length === 0 && <div className="empty card">No se encontraron normas.</div>}
      </div>

      <Footer />
    </div>
  )
}
