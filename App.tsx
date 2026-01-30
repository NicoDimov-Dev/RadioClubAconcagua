import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Theme } from './types';
import Home from './pages/Home';
import Activities from './pages/Activities';
import Resources from './pages/Resources';
import Calendar from './pages/Calendar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Estableciendo Dark Mode por defecto
  const [theme, setTheme] = useState<Theme>(Theme.DARK);

  useEffect(() => {
    // Sincronizar clase de tailwind con el estado inicial
    if (theme === Theme.DARK) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT;
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 transition-colors duration-300">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/calendar" element={<Calendar />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;