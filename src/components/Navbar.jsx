import { ShoppingBag, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <Link to="/" className="text-2xl font-black tracking-tighter">
          SOLE<span className="text-orange-500">SPACE.</span>
        </Link>

        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link to="/">Home</Link>
          <a href="#products">Sneakers</a>
          <a href="#footer">About</a>
        </div>

        <div className="flex items-center gap-5">
          <button aria-label="Search products">
            <Search size={21} />
          </button>

          <button aria-label="Shopping bag" className="relative">
            <ShoppingBag size={22} />
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </button>
        </div>

      </nav>
    </header>
  )
}

export default Navbar