import { useState } from 'react'
import Header from "./Components/Header"
import Hero from "./Components/Hero"
import ExtensionCart from "./Components/Extension-Cart"
import data from "./data.json"

function App() {
  const [isDark, setIsDark] = useState(false)
  const [filter, setFilter] = useState('all')
  const [extensions, setExtensions] = useState(data)

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
  }

  const handleRemove = (id) => {
    setExtensions(extensions.filter(ext => ext.id !== id))
  }

  const handleToggle = (id) => {
    setExtensions(extensions.map(ext => 
      ext.id === id ? { ...ext, isActive: !ext.isActive } : ext
    ))
  }

  return (
    <div className={`${
      isDark 
        ? 'bg-gradient-to-b from-[#040918] to-[#091540]' 
        : 'bg-gradient-to-b from-[#EBF2FC] to-[#EEF8F9]'
    } min-h-screen w-full pt-8 pb-12 transition-colors duration-300`}>
      <Header isDark={isDark} toggleTheme={toggleTheme} />
      <Hero isDark={isDark} onFilterChange={handleFilterChange} />
      <ExtensionCart 
        isDark={isDark} 
        filter={filter} 
        extensions={extensions}
        onRemove={handleRemove}
        onToggle={handleToggle}
      />
    </div>
  )
}

export default App