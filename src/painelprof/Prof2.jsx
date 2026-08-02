import { useState } from 'react';
import * as XLSX from 'xlsx';
import './Dashboard.css';

export default function Prof2(){
  const [aulaSelecionada, setAulaSelecionada] = useState(null);
  const [alunos, setAlunos] = useState([]);
  const [showModal, setShowModal] = useState(false);


  // 1. Simulação das aulas que o professor tem
  const minhasAulas = [
    { id: 101, nome: "Matemática", turma: "10º Ano A", nivel: "10-12th" },
    { id: 102, nome: "Português", turma: "7º Ano B", nivel: "7-9th" },
    { id: 103, nome: "Ciências", turma: "Nível Básico", nivel: "Basico" },
  ];

  // 2. Quando seleciona uma aula, busca os alunos (Simulação)
  const selecionarAula = (aula) => {
    setAulaSelecionada(aula);
    setAlunos([
      { id: "ID-2026-01", t1: 0, t2: 0, tpc: 0, ps: 0, md: 0, p: 0 },
      { id: "ID-2026-02", t1: 0, t2: 0, tpc: 0, ps: 0, md: 0, p: 0 },
    ]);
  };

  // 3. Lógica de cálculo automático
  const atualizarNota = (id, campo, valor) => {
    const num = parseFloat(valor) || 0;
    setAlunos(alunos.map(aluno => {
      if (aluno.id === id) {
        const a = { ...aluno, [campo]: num };
        
        // Exemplo de fórmula escolar:
        // MD (Média Desempenho) = (T1 + T2 + TPC) / 3
        a.md = parseFloat(((a.t1 + a.t2 + a.tpc) / 3).toFixed(2));
        
        // Total = (MD + Prova) / 2
        a.total = parseFloat(((a.md + a.p) / 2).toFixed(2));
        
        // Nota final arredondada
        a.nota = Math.round(a.total);
        
        return a;
      }
      return aluno;
    }));
  };

  const baixarModeloExcel = () => {
    const dataModelo = alunos.map(a => ({
      "ID ALUNO": a.id,
      "T1": 0, "T2": 0, "TPC": 0, "PS": 0, "P": 0
    }));
    
    const ws = XLSX.utils.json_to_sheet(dataModelo);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Lancamento");
    XLSX.writeFile(wb, `Modelo_${aulaSelecionada.nome}.xlsx`);
  };

  const handleEnviar = () => {
    const confirmar = window.confirm("Você está com certeza para enviar isso ao gerente? Não poderá editar depois.");
    if (confirmar) {
      console.log("Enviando para Node.js (Gerente e Professor)...", alunos);
      alert("Sucesso! Dados enviados e bloqueados.");
    }
  };

  return (
    <div className="dashboard-container">
      {!aulaSelecionada ? (
        <>
        <div className="header-section">
          <h1>Minhas Turmas e Sujeitos</h1>
          <p>Abaixo São a Suas Aulas Atribuidas</p>
        </div>
          <div className="cards-grid">
            {minhasAulas.map(aula => (
              <div key={aula.id} className="card-aula" onClick={() => selecionarAula(aula)}>
                <h3>{aula.nome}</h3>
                <p>{aula.turma} - {aula.nivel}</p>
                <small>Clique para lançar notas</small>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <button onClick={() => setAulaSelecionada(null)} style={{marginBottom:'10px'}}>← Voltar</button>
          <div className="action-bar">
            <h3>Lançando: {aulaSelecionada.nome} ({aulaSelecionada.turma})</h3>
            <div className='constante'>
              <button className="btn-excel"  onClick={baixarModeloExcel}>📥 Baixar Modelo Excel</button>
              <button className="btn-excel" style={{background:'#444'}} onClick={() => setShowModal(true)}>📤 Upload Excel</button>
            </div>
          </div>

          <div className="table-card">
            <div className="rola">
              <table className="results-table">
                <thead>
                  <tr>
                    <th>ID Aluno</th>
                    <th>T1</th><th>T2</th><th>TPC</th><th>PS</th>
                    <th style={{background:'#ffd600'}}>MD</th>
                    <th style={{background:'#1e88e5', color:'white'}}>P</th>
                    <th style={{background:'#3949ab', color:'white'}}>Total</th>
                    <th>Nota</th>
                  </tr>
                </thead>
                <tbody>
                  {alunos.map(aluno => (
                    <tr key={aluno.id}>
                      <td className="student-name">{aluno.id}</td>
                      <td><input className="input-tabela" type="number" onChange={(e) => atualizarNota(aluno.id, 't1', e.target.value)} /></td>
                      <td><input className="input-tabela" type="number" onChange={(e) => atualizarNota(aluno.id, 't2', e.target.value)} /></td>
                      <td><input className="input-tabela" type="number" onChange={(e) => atualizarNota(aluno.id, 'tpc', e.target.value)} /></td>
                      <td><input className="input-tabela" type="number" onChange={(e) => atualizarNota(aluno.id, 'ps', e.target.value)} /></td>
                      <td style={{fontWeight:'bold'}}>{aluno.md}</td>
                      <td><input className="input-tabela" type="number" onChange={(e) => atualizarNota(aluno.id, 'p', e.target.value)} /></td>
                      <td style={{fontWeight:'bold'}}>{aluno.total}</td>
                      <td>
                        <span className={`badge-nota ${aluno.nota >= 10 ? 'nota-positiva' : 'nota-negativa'}`}>
                          {aluno.nota}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="footer-actions">
            <button className="btn-salvar" onClick={() => alert("Salvo localmente no seu banco!")}>💾 Salvar por agora</button>
            <button className="btn-enviar" onClick={handleEnviar}>🚀 Enviar todas para Gerente</button>
          </div>
        </>
      )}

      {/* --- MODAL DE UPLOAD --- */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Upload de Notas (Excel)</h3>
            <p>Selecione o ficheiro .xlsx preenchido:</p>
            <input type="file" accept=".xlsx, .xls" />
            <div style={{marginTop:'20px', display:'flex', gap:'10px'}}>
              <button className="btn-enviar" onClick={() => setShowModal(false)}>Processar</button>
              <button className="btn-salvar" onClick={() => setShowModal(false)}>Fechar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

