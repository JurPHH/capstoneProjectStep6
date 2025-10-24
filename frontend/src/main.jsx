import './style.css';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ActionsCatalog from './pages/ActionsCatalog';
import Leaderboard from './pages/Leaderboard';
import { ToastProvider } from './components/ToastContext';

const ThemeContext = createContext();
export function useTheme(){ return useContext(ThemeContext); }

function ThemeProvider({ children }){
  const [theme, setTheme] = useState('light');

  useEffect(()=>{
    try{
      const stored = localStorage.getItem('theme');
      const initial = stored || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      setTheme(initial);
      if(initial === 'dark') document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
    }catch(e){ /* ignore */ }
  },[]);

  const toggle = () => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark';
      const html = document.documentElement;
      if (html) html.classList.toggle('dark', next === 'dark');
      try{ localStorage.setItem('theme', next); }catch(e){}
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/signin');
    setMenuOpen(false);
  };

  return (
    <nav className="p-4 bg-green-600 dark:bg-green-700 relative">
      <div className="flex justify-between items-center">
        <Link to="/" className="font-bold transition-colors duration-1000 text-4xl text-white hover:text-gray-800">
          EcoEcho
        </Link>

        { /* Desktop Menu */ }
        <div className="hidden md:flex items-center divide-x divide-gray-700">
          <Link to="/actions" className="font-semibold transition-colors duration-1000 text-white hover:text-gray-800 px-3">Actions</Link>
          <Link to="/leaderboard" className="font-semibold transition-colors duration-1000 text-white hover:text-gray-800 px-3">Leaderboard</Link>
          <Link to="/dashboard" className="font-semibold transition-colors duration-1000 text-white hover:text-gray-800 px-3">Dashboard</Link>

          {isLoggedIn ? (
            <button onClick={handleSignOut} className="font-semibold transition-colors duration-1000 text-white hover:text-gray-800 px-3">
              Sign Out
            </button>
          ) : (
            <Link to="/signin" className="hover:text-gray-200 font-semibold transition-colors duration-1000 text-white hover:text-gray-800 px-3">
              Sign In
            </Link>
          )}

          <button
            aria-label="Toggle dark mode"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggle}
            className="ml-2 p-2 rounded-full bg-black/30 hover:bg-black/70 dark:bg-white/30 dark:hover:bg-white/70"
          >
            {theme === 'dark' ? '🌞' : '🌙'}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center space-x-3">
          <button
            className="flex items-center text-4xl text-white dark:text-gray-100 focus:outline-none px-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
          <button
            aria-label="Toggle dark mode"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggle}
            className="ml-2 p-2 rounded-full bg-black/30 hover:bg-black/70 dark:bg-white/30 dark:hover:bg-white/70"
            >
            {theme === 'dark' ? '🌞' : '🌙'}
          </button>
        </div>
      </div>

      {/* Animated Mobile Dropdown */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'}`}
      >
        <div className="flex flex-col space-y-3 bg-green-600 dark:bg-green-700 p-3 rounded-lg shadow-lg divide-y divide-gray-700">
          <Link to="/actions" onClick={() => setMenuOpen(false)} className="text-center text-2xl font-semibold transition-colors duration-1000 text-white hover:text-gray-800 pt-2 px-3">Actions</Link>
          <Link to="/leaderboard" onClick={() => setMenuOpen(false)} className="text-center text-2xl font-semibold transition-colors duration-1000 text-white hover:text-gray-800 pt-2 px-3">Leaderboard</Link>
          <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="text-center text-2xl font-semibold transition-colors duration-1000 text-white hover:text-gray-800 pt-2 px-3">Dashboard</Link>

          {isLoggedIn ? (
            <button onClick={handleSignOut} className="text-center text-2xl font-semibold transition-colors duration-1000 text-white hover:text-gray-800 pt-2 px-3">
              Sign Out
            </button>
          ) : (
            <Link to="/signin" onClick={() => setMenuOpen(false)} className="text-center text-2xl font-semibold transition-colors duration-1000 text-white hover:text-gray-800 pt-2 px-3">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        <Navbar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/actions" element={<ActionsCatalog />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <ToastProvider>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </ToastProvider>
);
