import React, { useState } from 'react';
import './Dashboard.css';

export default function Prof3() {
  const [file, setFile] = useState(null);
  const [destino, setDestino] = useState('biblioteca'); // biblioteca ou gerente
  const [envios, setEnvios] = useState([
    { id: 1, nome: "Resumo de Álgebra", tipo: "PDF", destino: "Biblioteca", data: "20/04/2026", status: "Aprovado" },
    { id: 2, nome: "Relatório Mensal Abril", tipo: "DOCX", destino: "Gerente", data: "21/04/2026", status: "Pendente" },
  ]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) return alert("Selecione um ficheiro primeiro!");
    
    alert(`Enviando ${file.name} para ${destino}...`);
    // Aqui viria a lógica do Axios/Fetch para o Node.js
  };

  return (
    <div className="dashboard-container">
      <div className="header-section">
        <h1>Partilha de Materiais e Notas de Lição</h1>
        <p>Envie recursos para os alunos ou documentos para a secretaria.</p>
      </div>

      <div className="filter-card">
        <form onSubmit={handleUpload}>
          <div className='dentroForma'>
            
            <div className="filter-group">
              <label>Título do Material</label>
              <input type="text" className="input-nota" style={{width: '100%', textAlign: 'left'}} placeholder="Ex: Guia de Estudo de História" />
            </div>

            <div className="filter-group">
              <label>Disciplina / Aula</label>
              <select>
                <option>Português - 10º Ano</option>
                <option>Matemática - 7º Ano</option>
                <option>Secretaria (Administrativo)</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Ficheiro (PDF, DOCX, Imagem)</label>
              <input type="file" onChange={(e) => setFile(e.target.files[0])} style={{padding: '8px' , border: '1px solid #ddd', borderRadius: '4px', maxWidth: '97%'}} />
            </div>

            <div className="filter-group">
              <label>Enviar para onde?</label>
              <select value={destino} onChange={(e) => setDestino(e.target.value)}>
                <option value="biblioteca">📚 Biblioteca de Alunos</option>
                <option value="gerente">💼 Somente Gerente / Secretaria</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-enviar" style={{width: '200px'}}>🚀 Enviar Ficheiro</button>
        </form>
      </div>

      <div className="table-card">
        <h3 style={{padding: '20px', margin: 0, borderBottom: '1px solid #eee'}}>Meus Envios Recentes</h3>
          <div className="rola">
            <table className="results-table">
            <thead>
              <tr>
                <th>Nome do Documento</th>
                <th>Tipo</th>
                <th>Destino</th>
                <th>Data</th>
                <th>Status</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {envios.map((doc) => (
                <tr key={doc.id}>
                  <td className="student-name">{doc.nome}</td>
                  <td>{doc.tipo}</td>
                  <td><strong>{doc.destino}</strong></td>
                  <td>{doc.data}</td>
                  <td>
                    <span className={`status-badge ${doc.status === 'Aprovado' ? 'nota-positiva' : 'status-pendente'}`}>
                      {doc.status}
                    </span>
                  </td>
                  <td>
                    <button style={{border: 'none', background: 'none', color: '#c62828', cursor: 'pointer'}}>Deletar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};