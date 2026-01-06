import React, { useState } from 'react'

const Hero = ({ isDark, onFilterChange }) => {
  const [activeFilter, setActiveFilter] = useState('all')

  const handleFilterClick = (filter) => {
    setActiveFilter(filter)
    onFilterChange(filter)
  }

  return (
    <div className="container mx-auto px-5 md:px-8 mt-8 md:mt-12">
      {/* Filter buttons */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
        <h1 className={`text-2xl md:text-3xl lg:text-4xl font-bold transition-colors duration-300 ${
          isDark ? 'text-white' : 'text-[hsl(227,75%,14%)]'
        }`}>
          Extension List
        </h1>
        
        <div className="flex gap-2 md:gap-3 w-full sm:w-auto">
          <button 
            onClick={() => handleFilterClick('all')}
            className={`flex-1 sm:flex-none px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
              activeFilter === 'all'
                ? isDark
                  ? 'bg-[hsl(226,11%,37%)] text-white shadow-lg'
                  : 'bg-[hsl(227,75%,14%)] text-white shadow-lg'
                : isDark 
                  ? 'bg-[hsl(225,23%,24%)] text-white hover:bg-[hsl(226,11%,37%)]' 
                  : 'bg-white text-[hsl(227,75%,14%)] shadow-md hover:shadow-lg'
            }`}>
            All
          </button>
          <button 
            onClick={() => handleFilterClick('active')}
            className={`flex-1 sm:flex-none px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
              activeFilter === 'active'
                ? isDark
                  ? 'bg-[hsl(226,11%,37%)] text-white shadow-lg'
                  : 'bg-[hsl(227,75%,14%)] text-white shadow-lg'
                : isDark 
                  ? 'bg-[hsl(225,23%,24%)] text-white hover:bg-[hsl(226,11%,37%)]' 
                  : 'bg-white text-[hsl(227,75%,14%)] shadow-md hover:shadow-lg'
            }`}>
            Active
          </button>
          <button 
            onClick={() => handleFilterClick('inactive')}
            className={`flex-1 sm:flex-none px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
              activeFilter === 'inactive'
                ? isDark
                  ? 'bg-[hsl(226,11%,37%)] text-white shadow-lg'
                  : 'bg-[hsl(227,75%,14%)] text-white shadow-lg'
                : isDark 
                  ? 'bg-[hsl(225,23%,24%)] text-white hover:bg-[hsl(226,11%,37%)]' 
                  : 'bg-white text-[hsl(227,75%,14%)] shadow-md hover:shadow-lg'
            }`}>
            Inactive
          </button>
        </div>
      </div>
    </div>
  )
}

export default Hero