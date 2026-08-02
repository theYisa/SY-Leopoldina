import React from 'react';
import { LuGraduationCap, LuWallet, LuLibrary, LuUser } from "react-icons/lu";
import { NavLink, Outlet } from 'react-router-dom';
import './Dashboard.css';

export default function Aludash() {
  const menuLinks = [
    { link: '/adash', icon: <LuUser />, label: 'Perfil' },
    { link: '/adash/boletim', icon: <LuGraduationCap />, label: 'Notas' },
    { link: '/adash/financa', icon: <LuWallet />, label: 'Finanças' },
    { link: '/adash/biblioteca', icon: <LuLibrary />, label: 'Livros' }
  ];

  return (
    <div className="waterfall-app">
      <nav className="floating-menu">
        {menuLinks.map((e, i) => (
          <NavLink 
            key={i} 
            to={e.link} 
            className={({ isActive }) => isActive ? 'navlink active' : 'navlink'} 
            end={e.link === '/adash'}
          >
            {e.icon}
          </NavLink>
        ))}
      </nav>
      
      <main className="waterfall-container">
        <Outlet />
      </main>
    </div>
  );
}