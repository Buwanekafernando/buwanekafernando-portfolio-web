import React, { useState, useEffect } from 'react';
import Home from './pages/Home';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  useEffect(() => {
    document.body.classList.toggle('light-mode', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);
  useEffect(() => {
    const routes = { '/about':'about', '/projects':'projects', '/contact':'contact' };
    const id = window.location.hash.slice(1) || routes[window.location.pathname];
    if(id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);
  return <Home theme={theme} toggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />;
}
export default App;
