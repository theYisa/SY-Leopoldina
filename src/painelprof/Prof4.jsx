import React, { useState } from 'react';
import { LuCamera, LuLock, LuUser, LuBadgeDollarSign, LuCalendar, LuMail, LuPhone, LuGraduationCap, LuMapPin, LuX, LuEye, LuEyeOff, LuCircleCheck } from "react-icons/lu";
import './Dashboard.css';

export default function ProfConfig() {

    const professor = {
    foto: "art (3).jpg",
    id: "PROF-2026-BSI-04",
    nomeProprio: "Mamadú",
    apelido: "Buaro",
    genero: "Masculino",
    dataNascimento: "12/05/1992",
    nacionalidade: "Guineense",
    email: "yisa.dev@leopoldina.gw",
    telefone: "+245 95XXXXXXX",
   dataAdmissao: "01/02/2024",
    salarioBase: "250.000 XOF",
    subsidio: "25.000 XOF",
    statusContrato: "Efetivo",
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="dashboard-container">
      <header className="header-section">
        <h1>O Meu Perfil Profissional</h1>
        <p>Gerencie suas informações e segurança da conta.</p>
      </header>

      <div className="profile-layout-grid">
        
        <aside className="profile-sidebar-card">
          <div className="profile-avatar-section">
            <div className="avatar-holder">
              <img src={professor.foto} alt="Avatar" />
              <button className="change-avatar-btn"><LuCamera /></button>
            </div>
            <h2>{professor.nomeProprio} {professor.apelido}</h2>
            <span className="status-tag">{professor.statusContrato}</span>
          </div>

          <div className="quick-info">
            <div className="info-row">
              <LuBadgeDollarSign /> <span>{professor.salarioBase}</span>
            </div>
            <div className="info-row">
              <LuCalendar /> <span>Desde {professor.dataAdmissao}</span>
            </div>
          </div>
        </aside>

        {/* COLUNA DIREITA: ABAS DE INFORMAÇÃO */}
        <section className="profile-details-content">
          
          {/* BLOCO 1: DADOS PESSOAIS */}
          <div className="info-section-card">
            <h3><LuUser /> Informações Pessoais</h3>
            <div className="info-fields-grid">
              <div className="field">
                <label>ID de Funcionário</label>
                <p>{professor.id}</p>
              </div>
              <div className="field">
                <label>Gênero</label>
                <p>{professor.genero}</p>
              </div>
              <div className="field">
                <label>Data de Nascimento</label>
                <p>{professor.dataNascimento}</p>
              </div>
              <div className="field">
                <label>Nacionalidade</label>
                <p>{professor.nacionalidade}</p>
              </div>
              <div className="field">
                <label><LuMail /> Email</label>
                <p>{professor.email}</p>
              </div>
              <div className="field">
                <label><LuPhone /> Contacto</label>
                <p>{professor.telefone}</p>
              </div>
            </div>
          </div>

          
          {/* BLOCO 3: SEGURANÇA */}
          <div className="info-section-card security-card">
            <h3><LuLock /> Segurança da Conta</h3>
            <div className="password-update-area">
              <p>Mude sua palavra-passe regularmente para manter os dados dos alunos seguros.</p>
              <button className="btn-open-password" onClick={() => setIsModalOpen(true)}>Alterar Palavra-passe</button>
            </div>
          </div>

        </section>

        
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="header-icon"><LuLock /></div>
              <h2>Nova Palavra-passe</h2>
              <button className="close-x" onClick={() => setIsModalOpen(false)}><LuX /></button>
            </div>

            <form className="modal-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Senha Atual</label>
                <div className="input-wrapper">
                  <input type={showPass ? "text" : "password"} placeholder="Digite a senha antiga" />
                </div>
              </div>

              <div className="form-group">
                <label>Nova Senha</label>
                <div className="input-wrapper">
                  <input type={showPass ? "text" : "password"} placeholder="Mínimo 8 caracteres" />
                  <button type="button" className="toggle-eye" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <LuEyeOff /> : <LuEye />}
                  </button>
                </div>
              </div>

              <div className="password-requirements">
                <p><LuCircleCheck /> Deve conter pelo menos 8 caracteres</p>
                <p><LuCircleCheck /> Deve incluir números e símbolos</p>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                <button type="submit" className="btn-confirm">Guardar Alterações</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>

  );
}