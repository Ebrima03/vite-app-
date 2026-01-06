import Logo from '../assets/images/logo.svg'
import Sun from '../assets/images/icon-sun.svg'
import Moon from '../assets/images/icon-moon.svg'

const Header = ({ isDark, toggleTheme }) => {
  return (
    <div className={`container mx-auto mt-6 md:mt-10 py-4 md:py-5 rounded-xl md:rounded-2xl flex items-center justify-between px-5 md:px-8 shadow-sm transition-colors duration-300 ${
      isDark ? 'bg-[hsl(226,25%,17%)]' : 'bg-[hsl(200,60%,99%)]'
    }`}>
      <img 
        src={Logo} 
        alt="Logo" 
        className={`w-32 md:w-40 lg:w-44 transition-all duration-300 ${
          isDark ? 'brightness-0 invert' : ''
        }`}
      />
      <button 
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        className={`p-2.5 md:p-3 rounded-lg hover:scale-105 active:scale-95 transition-all duration-200 ${
          isDark ? 'bg-[hsl(226,11%,37%)]' : 'bg-white shadow-md'
        }`}
      >
        <img 
          src={isDark ? Sun : Moon} 
          alt={isDark ? 'Sun' : 'Moon'} 
          className='w-5 h-5 md:w-6 md:h-6'
        />
      </button>
    </div>
  )
}

export default Header