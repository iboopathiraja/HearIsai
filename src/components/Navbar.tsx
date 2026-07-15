import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer" onClick={closeMenu}>
            <div className="w-10 h-10 rounded-full bg-appbg flex items-center justify-center shadow-lg shadow-black/50 border border-gray-800">
              <svg className="w-5 h-5 text-brand-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14 3h-4v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3z"/>
              </svg>
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-white">HearIsai</span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                to="/"
                className={`${location.pathname === '/' || location.pathname === '/policy' ? 'text-white' : 'text-gray-300'} hover:text-brand-400 px-3 py-2 rounded-md text-sm font-medium transition-colors`}
              >
                Privacy Policy
              </Link>
              <Link
                to="/about"
                className={`${location.pathname === '/about' ? 'text-white' : 'text-gray-300'} hover:text-brand-400 px-3 py-2 rounded-md text-sm font-medium transition-colors`}
              >
                About
              </Link>
              <a
                href="mailto:boopathiraja.brk@gmail.com"
                className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all backdrop-blur-sm border border-white/10"
              >
                Contact Support
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-appbg border-b border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              onClick={closeMenu}
              className={`${location.pathname === '/' || location.pathname === '/policy' ? 'text-white' : 'text-gray-300'} hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left`}
            >
              Privacy Policy
            </Link>
            <Link
              to="/about"
              onClick={closeMenu}
              className={`${location.pathname === '/about' ? 'text-white' : 'text-gray-300'} hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left`}
            >
              About
            </Link>
            <a
              href="mailto:boopathiraja.brk@gmail.com"
              onClick={closeMenu}
              className="text-brand-400 block px-3 py-2 rounded-md text-base font-medium"
            >
              Contact Support
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
