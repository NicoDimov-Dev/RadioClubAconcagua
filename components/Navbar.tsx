import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Theme } from '../types';
import { LOGO_MAIN } from '../constants';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const location = useLocation();

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Actividades', path: '/activities' },
    { name: 'Recursos', path: '/resources' },
    { name: 'Calendario', path: '/calendar' }
  ];

  const Separator = () => (
    <div className="h-6 w-px bg-slate-300 dark:bg-slate-700 mx-2"></div>
  );

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src={LOGO_MAIN} alt="Radio Club Aconcagua" className="h-10 w-10 md:h-12 md:w-12 object-contain" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none text-primary">LU4MH</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 dark:text-slate-400">Radio Club Aconcagua</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold transition-colors hover:text-primary ${
                    location.pathname === link.path ? 'text-primary' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-2">
              {/* Separador entre Secciones y Redes */}
              <Separator />
              
              <div className="flex items-center gap-4 px-2">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary transition-colors flex items-center" title="Facebook">
                  <span className="material-icons-round text-xl">facebook</span>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary transition-colors flex items-center" title="Instagram">
                  <span className="material-icons-round text-xl">camera_alt</span>
                </a>
              </div>
              
              {/* Separador entre Redes y Theme Toggle */}
              <Separator />
              
              <button 
                onClick={onToggleTheme}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors ml-2"
                aria-label="Cambiar tema"
              >
                <span className="material-icons-round text-xl block dark:hidden">dark_mode</span>
                <span className="material-icons-round text-xl hidden dark:block text-yellow-400">light_mode</span>
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button className="p-2 rounded-md text-slate-600 dark:text-slate-300">
              <span className="material-icons-round">menu</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;