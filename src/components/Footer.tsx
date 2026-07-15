import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-appbg py-12 border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-8 h-8 rounded-full bg-appbg flex items-center justify-center border border-gray-700">
            <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14 3h-4v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3z"/>
            </svg>
          </div>
          <span className="font-display font-bold text-xl text-white">HearIsai</span>
        </div>
        
        <div className="flex space-x-6 text-sm text-gray-500">
          <Link to="/" className="hover:text-brand-400 transition-colors">Privacy Policy</Link>
          <Link to="/about" className="hover:text-brand-400 transition-colors">About</Link>
          <a href="mailto:boopathiraja.brk@gmail.com" className="hover:text-brand-400 transition-colors">Contact</a>
        </div>
      </div>
      <div className="mt-8 flex flex-col items-center justify-center gap-2">
        <span className="text-xs font-display font-medium text-gray-500 uppercase tracking-widest">BeyondZero Studios</span>
        <div className="text-xs text-gray-600">
          &copy; {new Date().getFullYear()} HearIsai. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
