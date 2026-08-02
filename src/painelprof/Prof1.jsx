import React, { useState } from 'react';
import './Dashboard.css';

export default function Prof1() {
  const [data, setData] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const anosAcademicos = [];
  for (let i = 2026; i >= 2006; i--) {
    anosAcademicos.push(`${i} / ${i + 1}`);
  }
  const niveis = [
    {value: '', label: 'Selecione...' }, {value: 'D', label: '10º Ano - 12º'}, {value: 'U', label: '7º Ano - 9º'}, {value: 'B', label: 'Nível Básico'}, 
    {value: 'I', label: 'Jardim Infantil'}, {value: 'P', label: 'Aula de Português'}, {value: 'S', label: 'Aula de Secretaria'},];
  const responseBackend = [
    { id: "1", nome: "Mamadú Baldé", resultados: { teste1: 14, teste2: 12, tpc: 15, presenca: "95%", ca: 13.5, prova: 14, total: 13.8, notaFinal: "14" } },
    { id: "2", nome: "Aissatu Djalo", resultados: { teste1: 10, teste2: 8, tpc: 12, presenca: "80%", ca: 10.0, prova: 9, total: 9.5, notaFinal: "10" } },
    { id: "3", nome: "Braima Sanhá", resultados: { teste1: 18, teste2: 19, tpc: 20, presenca: "100%", ca: 19.0, prova: 18, total: 18.5, notaFinal: "19" } },
    { id: "4", nome: "Mariama Cassamá", resultados: { teste1: 7, teste2: 9, tpc: 10, presenca: "75%", ca: 8.5, prova: 11, total: 9.8, notaFinal: "10" } },
    { id: "5", nome: "Fatoumata Bari", resultados: { teste1: 15, teste2: 14, tpc: 13, presenca: "92%", ca: 14.2, prova: 15, total: 14.6, notaFinal: "15" } },
    { id: "6", nome: "Augusto Gomes", resultados: { teste1: 11, teste2: 10, tpc: 11, presenca: "88%", ca: 10.8, prova: 8, total: 9.4, notaFinal: "09" } },
  ];
  const buscarAlunos = () => {
    setData(responseBackend); 
    setIsLoaded(true);
  };

  return (
    <div className="dashboard-container">
      <div className="header-section">
        <h1>Escola Irmã Leopoldina (Mangegem)</h1>
        <p>Gestão Escolar Avançada - Bissau 2026</p>
      </div>

      <div className="filter-card">

        <div className="filter-group">
          <label>Sessão Académica</label>
          <select>
            {anosAcademicos.map(ano => <option key={ano} value={ano}>{ano}</option>)}
          </select>
        </div>

        <div className="filter-group">
          <label>Nível / Ciclo</label> <select> {niveis.map((e)=> <option  value={e.value}>{e.label}</option>)}  </select> </div>

        <div className="filter-group">
          <label>Disciplina</label>
          <select>
            <option value="">Selecione...</option>
            <option>Língua Portuguesa</option>
            <option>Matemática</option>
            <option>Ciências Naturais</option>
            <option>História</option>
            <option>Geografia</option>
            <option>Educação Moral e Cívica</option>
            <option>Francês</option>
            <option>Inglês</option>
            <option>Educação Física</option>
            <option>Desenho</option>
          </select>
        </div>

        <button className="btn-search" onClick={buscarAlunos}>🔍 Pesquisar Alunos</button>
      </div>

      <div className="table-card">
        {!isLoaded ? (
          <div className="empty-state">
            <p>“Nenhum dado para mostrar .... Selecione escola, aula e sujeito”</p>
          </div>
        ) : (
          <div style={{overflowX: 'auto'}}>
            <table className="results-table">
              <thead>
                <tr>
                  <th className="student-name">Nome do Aluno</th>
                  <th>1º Teste</th>
                  <th>2º Teste</th>
                  <th>TPC</th>
                  <th>Presença</th>
                  <th style={{background:'#ffd600', color:'#000'}}>CA</th>
                  <th style={{background:'#1e88e5'}}>Prova</th>
                  <th style={{background:'#3949ab'}}>Total</th>
                  <th>Nota Final</th>
                </tr>
              </thead>
              <tbody>
                {data.map((aluno) => (
                  <tr key={aluno.id}>
                    <td className="student-name">{aluno.nome}</td>
                    <td>{aluno.resultados.teste1}</td>
                    <td>{aluno.resultados.teste2}</td>
                    <td>{aluno.resultados.tpc}</td>
                    <td>{aluno.resultados.presenca}</td>
                    <td style={{fontWeight:'bold'}}>{aluno.resultados.ca}</td>
                    <td>{aluno.resultados.prova}</td>
                    <td style={{fontWeight:'bold'}}>{aluno.resultados.total}</td>
                    <td>
                      <span className={`badge-nota ${aluno.resultados.total >= 10 ? 'nota-positiva' : 'nota-negativa'}`}>
                        {aluno.resultados.notaFinal}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

