import { useState } from 'react';
import { LuBell, LuCheckCheck, LuTrash2, LuUserPlus, LuWallet, LuTriangleAlert, LuCheck, LuInfo, LuX, LuUser, LuMail, LuCalendar, LuUserCheck, LuEye, LuBan } from 'react-icons/lu';
import { Link } from 'react-router-dom';

export default function Notifica() {
  const [detalheModal, setDetalheModal] = useState(null);
  const [notifs, setNotifs] = useState(null);
  
  const notificacoes = [
    { id: 1, type: 'candidatura', title: 'Nova Candidatura', msg: 'Mamadu Aliu inscreveu-se no 10º Ano.', time: 'há 2 min', status: 'unread', color: '#4169e1',
      detalhes: { nome: 'Mamadu Aliu', nivel: '10º Ano', encarregado: 'Amadu Aliu', tel: '95XXXXXXX' } },
    { id: 2, type: 'pagamento', title: 'Pagamento Confirmado', msg: 'Propina de Abril paga por Baldeh Domingas.', time: 'há 15 min', status: 'unread', color: '#00bf20',
      detalhes: { valor: '45.000 CFA', metodo: 'Dinheiro', ref: 'TRX-9902' } },
    { id: 3, type: 'alerta', title: 'Erro de Sistema', msg: 'Falha na base de dados.', time: 'há 1h', status: 'read', color: '#dc143c' },
  ];

  function apagarTudo () { if(window.confirm("Tens a certeza que queres apagar todas as notificações?")) { setNotifs([]); } };
  function aceitarTudo () { alert("Todas as candidaturas pendentes foram movidas para processamento."); };
  function removerUma (id) { setNotifs(notificacoes.filter(n => n.id !== id)); };

  function abrirFichaCompleta (aluno) {
    // Opção A: Alerta de teste
    alert(`A abrir a ficha completa de: ${aluno.nome}`);
    // Opção B: Ir para a página de candidaturas (se você tiver as rotas configuradas)
    // navigate('/awaiting-apps', { state: { alunoNome: aluno.nome } });
    setDetalheModal(null); // Fecha o modal de notificação
  };

  return (
    <div className="users-page light-theme">
      <header className="users-header">
        <div className="header-text">
          <h2 style={{color: '#1a368d'}}><LuBell /> Centro de Notificações</h2>
          <p>Acompanhe as atividades recentes do ecossistema Adorss.</p>
        </div>
        
        <div className="action-buttons">
          <button className="add-user-btn" onClick={aceitarTudo} style={{background: '#00bf20'}}>
            <LuCheckCheck /> Aceitar Tudo
          </button>
          <button className="add-user-btn" onClick={apagarTudo} style={{background: '#dc143c', border: 'none'}}>
            <LuTrash2 /> Limpar Tudo
          </button>
        </div>
      </header>

      <div className="notifications-container">
        {notificacoes.length > 0 ? (
          notificacoes.map((n) => (
            <div key={n.id} className={`notif-card glass-box ${n.status}`} style={{
              display: 'flex', 
              alignItems: 'center', 
              gap: '15px', 
              padding: '15px', 
              marginBottom: '12px',
              background: '#fff',
              borderLeft: `5px solid ${n.color}`,
              opacity: n.status === 'read' ? 0.8 : 1
            }}>
              <div className="notif-icon" style={{
                background: `${n.color}20`, 
                padding: '10px', 
                borderRadius: '10px',
                color: n.color
              }}>
                {n.type === 'candidatura' && <LuUserPlus />}
                {n.type === 'pagamento' && <LuWallet />}
                {n.type === 'alerta' && <LuTriangleAlert />}
              </div>

              <div className="notif-body" style={{flex: 1}}>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                  <strong style={{color: '#1a202c'}}>{n.title}</strong>
                  <span style={{fontSize: '12px', color: '#64748b'}}>{n.time}</span>
                </div>
                <p style={{margin: '5px 0', color: '#4a5568', fontSize: '14px'}}>{n.msg}</p>
                
                <div className="notif-actions" style={{display: 'flex', gap: '15px', marginTop: '10px'}}>
                  <button onClick={()=> setDetalheModal(n)}  style={{background: 'none', border: 'none', color: '#4169e1', cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '5px'}}>
                    <LuInfo size={14}/> Ver mais
                  </button>
                  <button onClick={() => removerUma(n.id)} style={{background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '13px'}}>
                    Marcar como lida
                  </button>
                </div>
              </div>

              <button onClick={() => removerUma(n.id)} className="close-x" style={{background: 'none', border: 'none', color: '#cbd5e1'}}>
                <LuX />
              </button>
            </div>
          ))
        ) : (
          <div style={{textAlign: 'center', padding: '50px', color: '#64748b'}}>
            <LuBell size={50} style={{opacity: 0.2}} />
            <p>Não tens novas notificações.</p>
          </div>
        )}
      </div>
      
      {detalheModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-body">

              {detalheModal.type === 'candidatura' && (
                <div className="details-box">
                    <p>{detalheModal.title}</p>
                  <div className="detail-item"><strong>Time:</strong> {detalheModal.time}</div>
                  <div className="detail-item"><strong>Status:</strong> {detalheModal.status}</div>

                  <div className="detail-item"><strong>Candidato:</strong> {detalheModal.detalhes.nome}</div>
                  <div className="detail-item"><strong>Nível:</strong> {detalheModal.detalhes.nivel}</div>
                  <div className="detail-item"><strong>Encarregado:</strong> {detalheModal.detalhes.encarregado}</div>
                  <div className="detail-item"><strong>Numero:</strong> {detalheModal.detalhes.tel}</div>

                  <Link 
                    className="view-all-btn" 
                    to={`/gmain/espera?id=${detalheModal.id}`}
                    style={{
                      marginTop: '15px', 
                      width: '100%', 
                      padding: '12px', 
                      background: '#e0e7ff', 
                      color: '#4338ca', 
                      border: '1px solid #c7d2fe', 
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    <LuEye /> Ver Ficha Completa do Aluno
                  </Link>
                </div>
              )}

              {detalheModal.type === 'pagamento' && (
                <div className="details-box" style={{background: '#f0fff4', padding: '15px', borderRadius: '8px'}}>
                  <p><strong>Valor:</strong> {detalheModal.detalhes.valor}</p>
                  <p><strong>Método:</strong> {detalheModal.detalhes.metodo}</p>
                  <p><strong>Referência:</strong> {detalheModal.detalhes.ref}</p>
                </div>
              )}

              <div style={{marginTop: '15px', fontSize: '14px', color: '#64748b'}}>
                <p><strong>Log:</strong> {detalheModal.msg}</p>
              </div>

            </div>
            <div className="form-footer" style={{display: 'flex', gap: '10px', justifyContent: 'flex-end'}}>
              <button className="btn-cancel" onClick={() => setDetalheModal(null)} style={{color: '#64748b'}}>Fechar</button>
              
              {/* BOTÕES DE DECISÃO (Apenas para tipos que precisam de aprovação) */}
              {(detalheModal.type === 'candidatura' || detalheModal.type === 'pagamento') && (
                <>
                  <button className="btn-cancel" style={{borderColor: '#dc143c', color: '#dc143c'}}>
                    <LuBan /> Rejeitar
                  </button>
                  <button className="btn-save" style={{background: '#00bf20'}}>
                    <LuCheck /> Confirmar
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}