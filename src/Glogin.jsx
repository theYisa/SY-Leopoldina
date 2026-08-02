import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { LuUser, LuLock, LuLogIn, LuSunMoon } from "react-icons/lu";
import './Glogin.css';

export default function Glogin() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  function handleInput(e) {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };
  function handleLogin(e){
    e.preventDefault();
    console.log("Login Admin:", credentials);
    navigate('/gmain');
  };

  return (
    <div className="login-gerente-full">
      <div className="glow-m"></div>

      <div className="login-admin-card">
        <div className="admin-brand-col">
          <div className="admin-logo"> <div className="icon-box">M</div> <span>Leopoldina</span> </div>
          <h1>Gerência & Administração</h1>
          <p>Painel de controle centralizado para a gestão escolar.</p>
          <div className="footer-copyright">
            © {new Date().getFullYear()} Adorss System. Guinea-Bissau.
          </div>
        </div>

        <div className="admin-form-col">
          <form onSubmit={handleLogin}>
            <h2>{t('contact')} Académico</h2>
            <p>Insira suas credenciais para acessar o painel de controle.</p>

            <div className="input-admin-group">
              <label><LuUser /> ID de Administrador</label>
              <input type="text" name="email" placeholder="Ex: ADM001" onChange={handleInput} required />
            </div>

            <div className="input-admin-group">
              <label><LuLock /> Senha de Segurança</label>
              <input type="password" name="password" placeholder="••••••••" onChange={handleInput} required />
            </div>

            <button type="submit" className="btn-admin-login">
              Aceder ao Painel <LuLogIn />
            </button>
            
          </form>
        </div>
      </div>
    </div>
  );
}