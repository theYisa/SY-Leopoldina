import { useEffect, useState } from 'react';
import { LuUser, LuLockOpen, LuGlobe, LuBell, LuMoon, LuSun, LuSave, LuCamera } from 'react-icons/lu';
// import './Grt.css';
import { useTranslation } from 'react-i18next';

export default function Gconfigurar() {
  const [arquivo, mudarArquivos] = useState({img: '', name: '', email: '', lang: ''});
  const {t, i18n} = useTranslation();

    function changeLanguage(clang){
    i18n.changeLanguage(clang.target.value);
  }
  function handleFoto(foto){
    const img = foto.target.files[0];
    const reader = new FileReader();
    reader.onloadend = ()=> mudarArquivos({...arquivo, img: reader.result});
    reader.readAsDataURL(img);
  }
  function handleText(text){
    const {value, name} = text.target;
    mudarArquivos({...arquivo, [name]: value});
  }

  return (
    <div className="config-page">
      <header className="config-header">
        <div className="header-info">
          <h2>{t('configurar.titulo1')}</h2>
          <p>{t('configurar.subtitulo')}</p>
        </div>
      </header>
      <div className="config-grid">
        <div className="config-main">
          <section className="config-section glass-box">
            <h3 className="section-title"><LuUser size={18} />{t('configurar.titulo2')}</h3>
            <div className="profile-upload">

               <label htmlFor='mFoto' className="avatar-placeholder">
                {arquivo.img ? <img src={arquivo.img} className="tocar"/> : <div> <LuUser size={40} /> <button className="btn-change-photo"><LuCamera size={14} /></button> </div>}
                <input type='file' name='mFoto' id='mFoto' style={{display: 'none'}} onChange={handleFoto}/>
              </label>
              <div className="upload-text">
                <strong>{t('configurar.foto_label')}</strong>
                <span>{t('configurar.foto_info')}</span>
              </div>
            </div>

            <div className="grid-inputs">
              <div className="input-group">
                <label>{t('configurar.nome')}</label>
                <input type="text" placeholder="Nome do Gerente" defaultValue="Gerente Leopoldina" name='nome' onChange={handleText}/>
              </div>
              <div className="input-group">
                <label>{t('configurar.nome_placeholder')}</label>
                <input type="email" placeholder="email@exemplo.com" name='email' onChange={handleText}/>
              </div>
            </div>
          </section>

          <section className="config-section glass-box">
            <h3 className="section-title"><LuGlobe size={18} /> {t('configurar.titulo3')}</h3>
            <div className="grid-inputs">
              <div className="input-group">
                <label>{t('configurar.idioma')}</label>
                <select value={i18n.language}  onChange={changeLanguage}>
                  <option value="pt">Português (Guiné-Bissau)</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div className="input-group">
                <label>{t('configurar.tema')}</label>
                <div className="theme-toggle">
                  <button >
                    <LuMoon size={16}/> {t('configurar.tema_escuro')}
                  </button>
                  <button >
                    <LuSun size={16}/> {t('configurar.tema_claro')}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="config-sidebar">
          
          <section className="config-section glass-box">
            <h3 className="section-title"><LuLockOpen size={18} /> {t('configurar.titulo4')}</h3>
            <div className="input-group">
              <label>{t('configurar.atual')}</label>
              <input type="password" placeholder="••••••••" />
            </div>
            <div className="input-group">
              <label>Nova Senha</label>
              <input type="password" placeholder="{t('configurar.nova')}" />
            </div>
            <div className="input-group">
              <label>Confirmar Nova Senha</label>
              <input type="password" placeholder="{t('configurar.confirmar')}" />
            </div>
            <p className="security-note">{t('configurar.nota')}</p>
          </section>

          <button className="btn-save-all">
            <LuSave size={18} /> {t('configurar.botao_salvar')}</button>
        </div>
      </div>
    </div>
  );
}