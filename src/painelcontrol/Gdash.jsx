import { LuLayoutDashboard, LuUsers, LuWallet, LuLibrary, LuSettings2, LuLogOut, LuGraduationCap, LuFileUp, LuAlignVerticalJustifyEnd } from "react-icons/lu";
import { Link, NavLink, Outlet } from "react-router-dom";
import './Gdesign.css';

export default function Gdash() {
  const menuItems = [
    { id: 'dash', label: 'Dashboard', icon: <LuLayoutDashboard />, link: '/gmain' },
    { id: 'users', label: 'Utilizadores', icon: <LuUsers />, link: '/gmain/user' },
    { id: 'acad', label: 'Académico', icon: <LuGraduationCap />, link: '/gmain/academico' },
    { id: 'fin', label: 'Financeiro', icon: <LuWallet />, link: '/gmain/gfinanceiro' },
    { id: 'docs', label: 'Envio de Docs', icon: <LuFileUp />, link: '/gmain/genviar' },
    { id: 'lib', label: 'Em Espera', icon: <LuLibrary />, link: '/gmain/espera' },
    { id: 'not', label: 'Notificações', icon: <LuAlignVerticalJustifyEnd />, link: '/gmain/notificacao' },
  ];

  return (
    <div className="dash-container">

      <aside className="sidebar-manager">
        <div className="sidebar-top">
          <div className="brand-manager"> <div className="brand-logo">G</div> <p className="brand-text">Paniel</p> </div>
          <nav className="nav-menu"> {menuItems.map((item, index) => ( <NavLink key={index} to={item.link} className="nav-link-manager" end={item.link === '/gmain'} > <span className="nav-icon">{item.icon}</span> <span className="nav-label">{item.label}</span> </NavLink> ))} </nav>
        </div>

        <div className="sidebar-bottom">
          <Link className="bottom-link logout" to='/glogin'>
            <LuLogOut /> <span>Sair do Painel</span>
          </Link>
          <Link className="bottom-link settings" to='/gmain/configurar'>
            <LuSettings2 /> <span>Configurações</span>
          </Link>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header-spacer"></header>
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  );
}