const ExtensionCart = ({ isDark, filter, extensions, onRemove, onToggle }) => {
  // Filter the extensions based on the selected filter
  const filteredData = extensions.filter(extension => {
    if (filter === 'active') return extension.isActive === true
    if (filter === 'inactive') return extension.isActive === false
    return true // 'all' - show everything
  })

  return (
    <div className='container mx-auto px-5 md:px-8 mt-8 md:mt-10'>
      {filteredData.length === 0 ? (
        <div className={`text-center py-12 ${
          isDark ? 'text-[hsl(0,0%,78%)]' : 'text-[hsl(226,11%,37%)]'
        }`}>
          <p className="text-xl">No extensions found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredData.map((extension) => (
            <div 
              key={extension.id}
              className={`p-5 md:p-6 rounded-xl transition-all duration-300 ${
                isDark 
                  ? 'bg-[hsl(226,25%,17%)] hover:bg-[hsl(225,23%,24%)] shadow-lg' 
                  : 'bg-[hsl(200,60%,99%)] hover:shadow-xl shadow-md'
              }`}
            >
              <div className="flex gap-4 items-start mb-4">
                {/* Logo */}
                <div className={`flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center ${
                  isDark ? 'bg-[hsl(225,23%,24%)]' : 'bg-white'
                }`}>
                  <img 
                    src={extension.logo} 
                    alt={extension.name}
                    className="w-8 h-8 md:w-10 md:h-10 object-contain"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Header with name */}
                  <h3 className={`text-lg md:text-xl font-semibold leading-tight mb-2 ${
                    isDark ? 'text-white' : 'text-[hsl(227,75%,14%)]'
                  }`}>
                    {extension.name}
                  </h3>

                  {/* Description */}
                  <p className={`text-sm md:text-base leading-relaxed ${
                    isDark ? 'text-[hsl(0,0%,78%)]' : 'text-[hsl(226,11%,37%)]'
                  }`}>
                    {extension.description}
                  </p>
                </div>
              </div>

              {/* Footer with remove button and switch */}
              <div className={`flex items-center justify-between pt-4 border-t ${
                isDark ? 'border-[hsl(225,23%,24%)]' : 'border-[hsl(217,61%,90%)]'
              }`}>
                {/* Remove Button */}
                <button 
                  onClick={() => onRemove(extension.id)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
                    isDark
                      ? 'bg-red-900/50 text-red-300 hover:bg-red-900 border border-red-700'
                      : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                  }`}
                >
                  Remove
                </button>

                {/* Toggle Switch */}
                <div className="flex items-center gap-2">
                  {/* <span className={`text-sm font-medium ${
                    isDark ? 'text-[hsl(0,0%,78%)]' : 'text-[hsl(226,11%,37%)]'
                  }`}>
                    {extension.isActive ? 'Active' : 'Inactive'}
                  </span> */}
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={extension.isActive}
                      className="sr-only peer"
                      onChange={() => onToggle(extension.id)}
                    />
                    <div className={`w-11 h-6 rounded-full peer transition-colors duration-300 ${
                      extension.isActive
                        ? 'bg-green-500'
                        : isDark 
                          ? 'bg-[hsl(226,11%,37%)]' 
                          : 'bg-[hsl(0,0%,78%)]'
                    } peer-focus:ring-2 peer-focus:ring-offset-2 ${
                      extension.isActive 
                        ? 'peer-focus:ring-green-500' 
                        : 'peer-focus:ring-[hsl(226,11%,37%)]'
                    }`}>
                      <div className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full transition-transform duration-300 ${
                        extension.isActive ? 'translate-x-5' : 'translate-x-0'
                      }`}></div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ExtensionCart