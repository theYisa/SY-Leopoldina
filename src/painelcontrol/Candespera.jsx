import { useState } from 'react';
import { LuCheck, LuTrash2, LuEye, LuX, LuUser, LuPhone, LuUsers, LuBookOpen, LuMapPin, LuCalendar, LuInfo } from 'react-icons/lu';
// import './Grt.css';

export default function AwaitingApps() {
  const [filter, setFilter] = useState("todos");
  const [selectedApp, setSelectedApp] = useState(null);

    const handleAccept = (id) => {
    alert(`Aluno ${id} aceite com sucesso!`);
    setApplications(applications.filter(app => app.id !== id));
    setSelectedApp(null);
  };

  const handleDelete = (id) => {
    if(window.confirm("Tens a certeza que queres eliminar esta candidatura?")) {
      setApplications(applications.filter(app => app.id !== id));
      setSelectedApp(null);
    }
  };

  const [applications, setApplications] = useState([
    { 
      id: 1, foto: '', nome: 'Yusuf O.', apelido: 'Yisa', nacimentoData: '2010-05-12', naturalDe: 'Nigeria', 
      sector: 'Educação', morada: 'Bissau, Antula', idade: '15', escolaridadeAtual: '9º Ano', 
      estadoCivil: 'Solteiro', profissão: 'Estudante', nomePai: 'Bello Yisa', nomeMae: 'Aminat Yisa', 
      contactoPrincipal: '+245 956000000', nomeResponsável: 'Bello Yisa', grauParentesco: 'Pai', 
      contactoEmergência: '+245 967000000', email: 'yisa@tech.com', nivel: 'secundario', dataInscricao: '2026-04-15'
    },
    { 
      id: 2, nome: 'Mariama', apelido: 'Djalo', nivel: 'portugues', contactoPrincipal: '+245 955111222',
      escolaridadeAtual: 'Básico', dataInscricao: '2026-04-18'
    }
  ]);

  const filteredApps = filter === "todos" 
    ? applications 
    : applications.filter(app => app.nivel === filter);

  return (
    <div className="users-page light-theme">
      <header className="users-header">
        <div className="header-text">
          <h2 style={{color: '#1a368d'}}>Gestão de Candidaturas</h2>
          <p>Organize e valide os novos ingressos na Escola Irmã Leopoldina.</p>
        </div>
      </header>

      {/* 1. BOTÕES DE FILTRO (SORTE) */}
      <div className="users-actions glass-box" style={{background: '#fff', marginBottom: '20px'}}>
        <div className="tabs">
          <button className={filter === 'todos' ? 'active' : ''} onClick={() => setFilter('todos')}>Todos</button>
          <button className={filter === 'primario' ? 'active' : ''} onClick={() => setFilter('primario')}>Primário</button>
          <button className={filter === 'secundario' ? 'active' : ''} onClick={() => setFilter('secundario')}>Secundário</button>
          <button className={filter === 'portugues' ? 'active' : ''} onClick={() => setFilter('portugues')}>Português</button>
        </div>
      </div>

      {/* 2. ESTILO DE TABELA MAIS LIMPO */}
      <div className="table-container glass-box" style={{background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'}}>
        <div className="guadar">
          <table className="users-table">
            <thead>
              <tr style={{background: '#f8fafc'}}>
                <th>Candidato</th>
                <th>Nível Solicitado</th>
                <th>Contacto</th>
                <th>Data Inscrição</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                      <div style={{width: '35px', height: '35px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        {app.foto ? <img src={app.foto} style={{width:'100%', borderRadius:'50%'}}/> : <LuUser size={18} color="#64748b"/>}
                      </div>
                      <strong>{app.nome} {app.apelido}</strong>
                    </div>
                  </td>
                  <td><span className={`badge ${app.nivel}`}>{app.nivel}</span></td>
                  <td>{app.contactoPrincipal}</td>
                  <td>{app.dataInscricao}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-btn" onClick={() => setSelectedApp(app)}><LuEye /> Detalhes</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. MODAL COM TODAS AS INFORMAÇÕES DA INSCRIÇÃO */}
      {selectedApp && (
        <div className="modal-overlay">
          <div className="modal-content" style={{background: '#fff', maxWidth: '800px', width: '90%'}}>
            <div className="modal-header">
              <h3><LuInfo /> Ficha Completa de Inscrição</h3>
              <button className="close-x" onClick={() => setSelectedApp(null)}><LuX /></button>
            </div>

            <div className="modal-scroll-area" style={{maxHeight: '70vh', overflowY: 'auto', padding: '10px'}}>
              <div className="grid-details" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px'}}>
                
                <section>
                  <h4 style={{borderBottom: '2px solid #eee', color: '#1a368d'}}><LuUser /> Dados Pessoais</h4>
                  <p><strong>Natural de:</strong> {selectedApp.naturalDe}</p>
                  <p><strong>Nascimento:</strong> {selectedApp.nacimentoData}</p>
                  <p><strong>Idade:</strong> {selectedApp.idade}</p>
                  <p><strong>Morada:</strong> {selectedApp.morada}</p>
                  <p><strong>Profissão:</strong> {selectedApp.profissão}</p>
                </section>

                <section>
                  <h4 style={{borderBottom: '2px solid #eee', color: '#1a368d'}}><LuUsers /> Família</h4>
                  <p><strong>Pai:</strong> {selectedApp.nomePai}</p>
                  <p><strong>Mãe:</strong> {selectedApp.nomeMae}</p>
                  <p><strong>Responsável:</strong> {selectedApp.nomeResponsável} ({selectedApp.grauParentesco})</p>
                </section>

                <section>
                  <h4 style={{borderBottom: '2px solid #eee', color: '#1a368d'}}><LuBookOpen /> Académico</h4>
                  <p><strong>Nível:</strong> {selectedApp.nivel}</p>
                  <p><strong>Escolaridade Anterior:</strong> {selectedApp.escolaridadeAtual}</p>
                </section>
              </div>
            </div>

            <div className="form-footer" style={{marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
              <button className="btn-cancel" onClick={() => setSelectedApp(null)}>Fechar</button>
              <button className="toggle-btn to-disable" style={{padding: '10px 20px'}} onClick={handleDelete}><LuTrash2 /> Rejeitar</button>
              <button className="btn-save" style={{background: '#00bf20', padding: '10px 20px'}} onClick={handleAccept}><LuCheck /> Aceitar Inscrição</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}