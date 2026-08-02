import {   LuAlbum, LuAmbulance, LuApple, LuArchive, LuAtom, LuFileCheck2, LuFileUp, LuLogOut, LuSearchCheck, LuSearchCode, LuSearchSlash, LuSearchX, LuSettings2, LuUsers, LuUserSearch  } from "react-icons/lu";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import './Dashboard.css'

export default function Profdash(){
    const menuItems = [
    { id: 'dash', label: 'Pesquisa Geral', icon: <LuAtom />, link: '/pdash'},
    { id: 'notas', label: 'Lançar Notas', icon: <LuUsers />, link: '/pdash/prof2' },
    { id: 'mat', label: 'Enviar Materiais', icon: <LuFileUp/>, link: '/pdash/prof3'},
  ];

  const navigate = useNavigate();
  function handleSair(){
    if (window.confirm('Deseja Realmente Sair?')){

    }
  }

    return (
    <div className='dash-full'>
      <aside className='dash-bar'>
        <div className="fundido">
          <div className='brand'> <div className="brand-icon">Pr</div> <span className='sub'>Panel</span> </div>
          <nav> {menuItems.map((e, i)=> <NavLink key={i} to={e.link} className={`nav-item p`} end={e.link == '/pdash'}> {e.icon}  <span>{e.label}</span></NavLink>)} </nav>
        </div>
        <div className="inferir">
          <button className="logout-btn" onClick={handleSair}> <div className="icons"> <LuLogOut /></div> <p>Logout</p></button>
          <Link className="conf-btn" to='/pdash/config'> <div className="icons"> <LuSettings2 /></div> <p>Settings</p></Link>
        </div>
      </aside>
      <aside className="segundo">
        <Outlet />
      </aside>
    </div>
    )
}