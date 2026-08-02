import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LuMail, LuKeyRound, LuArrowRight, LuLanguages } from "react-icons/lu";
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const { t, i18n } = useTranslation();
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };
  function mudarLingua(lingua){
    i18n.changeLanguage(lingua);
  }
  const navigate = useNavigate();

  return (
    <div className="login-user-mobile">
      <div className="wave-bg">
        <svg viewBox="0 0 500 150" preserveAspectRatio="none">
          <path d="M0.00,49.98 C149.99,150.00 349.20,-49.98 500.00,49.98 L500.00,0.00 L0.00,0.00 Z"></path>
        </svg>
      </div>
      <header className="mobile-header">
        <div className="user-logo">EEIL</div>
        <div className='lang-toggle' onClick={()=> mudarLingua(t('inicial.language') == 'PT' ? 'en' : 'pt')} >{t('inicial.language')}</div>
      </header>
      <main className="mobile-content">
        <div className="welcome-text">
          <h1>Olá!</h1> <p>Bem-vindo à Escola Irmã Leopoldina. <br/>Faça login para acessar o seu portal.</p> 
        </div>
        <form className="mobile-form">
          <div className="input-app-group">
            <LuMail className="input-icon" />
            <input type="email" name="email" placeholder="Email Académico" onChange={handleInput} required />
          </div>
          <div className="input-app-group">
            <LuKeyRound className="input-icon" />
            <input type="password" name="password" placeholder="Senha de Acesso" onChange={handleInput} required />
          </div>
          <Link className="forgot-link">Esqueceu a senha?</Link>
          <button type="submit" className="btn-app-login" onClick={()=> navigate('/adash')}> Entrar no Portal <LuArrowRight /> </button>
        </form>
      </main>

      <footer className="mobile-footer"> 
        <p>Não tem uma conta acadêmica?</p> 
        <Link to="/inscricao" className="candidatar-link">candidate-se aqui</Link> 
      </footer>

    </div>
  );
}