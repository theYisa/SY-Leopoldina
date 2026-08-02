import React, { useState } from 'react';
import { LuUser, LuMail, LuPhone, LuCalendar, LuMapPin, LuBookOpen, LuShieldCheck, LuKey, LuLock, LuX, LuEyeOff, LuEye, LuCircleCheck } from "react-icons/lu";

export default function Alu1() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPass, setShowPass] = useState(false);

  return (
    <section className="profile-wrapper fade-in">
      
      {/* 1. CABEÇALHO DE IDENTIDADE */}
      <div className="profile-header-card">
        <div className="avatar-section">
          <img src="art (3).jpg" alt="Foto do Aluno" className="student-photo-large" />
          <div className="online-indicator"></div>
        </div>
        <div className="header-info">
          <h1>Mamadú Buaro</h1>
          <span className="student-tag">ID: 2026-991 • 10º Ano A</span>
          <div className="status-pill active">Conta Ativa</div>
        </div>
      </div>

      <div className="info-grid">
        
        {/* 2. DADOS PESSOAIS */}
        <div className="info-card">
          <h3><LuUser /> Informações Pessoais</h3>
          <div className="data-list">
            <div className="data-item">
              <label><LuCalendar /> Data de Nascimento</label>
              <p>15 de Abril de 2008</p>
            </div>
            <div className="data-item">
              <label><LuUser /> Idade</label>
              <p>18 anos</p>
            </div>
            <div className="data-item">
              <label><LuShieldCheck /> Nacionalidade</label>
              <p>Guineense</p>
            </div>
          </div>
        </div>

        {/* 3. CONTACTO E ACESSO */}
        <div className="info-card">
          <h3><LuMail /> Contacto & Segurança</h3>
          <div className="data-list">
            <div className="data-item">
              <label>E-mail Institucional</label>
              <p>mamadu.b@irma-leopoldina.gw</p>
            </div>
            <div className="data-item">
              <label><LuPhone /> Telefone</label>
              <p>+245 96XXXXXXX</p>
            </div>
            <button className="btn-change-password" onClick={()=> setIsModalOpen(true)}>
              <LuKey /> Alterar Senha
            </button>
          </div>
        </div>

        {/* 4. DADOS ACADÉMICOS */}
        <div className="info-card full-width">
          <h3><LuBookOpen /> Detalhes da Matrícula</h3>
          <div className="academic-grid">
            <div className="data-item">
              <label>Data de Admissão</label>
              <p>12 de Outubro de 2024</p>
            </div>
            <div className="data-item">
              <label>Regime</label>
              <p>Diurno / Presencial</p>
            </div>
            <div className="data-item">
              <label>Director de Turma</label>
              <p>Prof. Mamadú Djau</p>
            </div>
            <div className="data-item">
              <label><LuMapPin /> Localidade</label>
              <p>Bissau, Guiné-Bissau</p>
            </div>
          </div>
        </div>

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
    </section>
  );
}