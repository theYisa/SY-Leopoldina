import { useState } from 'react';
// import './Grt.css';
import { LuFileSpreadsheet, LuGraduationCap, LuLock, LuLockOpen, LuTriangleAlert } from 'react-icons/lu';

export default function Gacademico() {
  const [filterTurma, setFilterTurma] = useState('7A');

  // Mock das turmas e status de notas
  const turmasStatus = [
    { id: 1, nome: '7ª Ano - Turma A', professor: 'Dr. Mamadu', status: 'aberto', progresso: 85 },
    { id: 2, nome: '8ª Ano - Turma B', professor: 'Dra. Alice', status: 'bloqueado', progresso: 100 },
    { id: 3, nome: '9ª Ano - Turma A', professor: 'Dr. Bakar', status: 'atrasado', progresso: 40 },
    { id: 4, nome: '10ª Ano - Turma Y', professor: 'Mr. Ballo', status: 'atrasado', progresso: 50 },
  ];

  return (
    <div className="acad-page">
      <header className="acad-header">
        <div className="header-info">
          <h2>Controle Académico</h2>
          <p>Gerencie prazos de lançamento e visualize o desempenho das turmas.</p>
        </div>
        <div className="acad-actions">
          <button className="btn-pauta"><LuFileSpreadsheet /> Gerar Pauta Geral</button>
        </div>
      </header>
      
      <section className="turmas-grid">
        {turmasStatus.map((t) => (
          <div key={t.id} className="turma-card glass-box">
            <div className="turma-info">
              <div className="t-icon"><LuGraduationCap /></div>
              <div>
                <h4>{t.nome}</h4>
                <span>Prof: {t.professor}</span>
              </div>
            </div>

            <div className="progresso-area">
              <div className="progresso-header">
                <span>Lançamento de Notas</span>
                <span>{t.progresso}%</span>
              </div>
              <div className="bar-bg">
                <div className="bar-fill" style={{ width: `${t.progresso}%` }}></div>
              </div>
            </div>

            <div className="turma-footer">
              <span className={`status-tag ${t.status}`}>
                {t.status === 'bloqueado' ? <LuLock size={14}/> : <LuLockOpen size={14}/>}
                {t.status}
              </span>
              <button className={`btn-lock ${t.status === 'aberto' ? 'lock' : 'unlock'}`}>
                {t.status === 'aberto' ? 'Bloquear' : 'Desbloquear'}
              </button>
            </div>
          </div>
        ))}
      </section>

      <section className="quick-stats glass-box">
      <div className="t-container">
        <div className="guaia">
          <h3><LuTriangleAlert size={18} color="#ff8c00"/> Alunos em Risco</h3>
            <table className="acad-table">
              <thead>
                <tr>
                  <th>Aluno</th>
                  <th>Turma</th>
                  <th>Média Atual</th>
                  <th>Faltas</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Carlos Gomes</td>
                  <td>9ª A</td>
                  <td className="low-grade">8.4</td>
                  <td>5</td>
                  <td><button className="btn-notificar">Avisar Encarregado</button></td>
                </tr>
                <tr>
                  <td>Sene Cassamá</td>
                  <td>7ª A</td>
                  <td className="low-grade">9.1</td>
                  <td>2</td>
                  <td><button className="btn-notificar">Avisar Encarregado</button></td>
                </tr>
              </tbody>
            </table>
        </div>
        </div>
      </section>
    </div>
  );
}