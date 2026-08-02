import { useState } from 'react';
import { LuLibrary, LuBookPlus, LuSearch, LuArrowLeftRight, LuClock, LuCircleCheck, LuBookOpen } from 'react-icons/lu';
// import './Grt.css';

export default function Gbiblioteca () {
  // Mock de dados da biblioteca
  const livros = [
    { id: 1, titulo: "Matemática Geral 10ª", autor: "Dra. Maria Silva", total: 40, disponivel: 12, categoria: "Didático" },
    { id: 2, titulo: "Os Lusíadas", autor: "Luís de Camões", total: 10, disponivel: 8, categoria: "Literatura" },
    { id: 3, titulo: "Física Quântica", autor: "Prof. Bakar", total: 5, disponivel: 0, categoria: "Científico" },
  ];

  const requisicoes = [
    { aluno: "Augusto I.", livro: "Matemática Geral 10ª", data: "12 Abr", prazo: "19 Abr", status: "pendente" },
    { aluno: "Fatima B.", livro: "Os Lusíadas", data: "10 Abr", prazo: "17 Abr", status: "atrasado" },
  ];

  return (
    <div className="lib-page">
      <header className="lib-header">
        <div className="header-info">
          <h2>Gestão da Biblioteca</h2>
          <p>Controle o acervo escolar e a requisição de livros por alunos e professores.</p>
        </div>
        <div className="lib-actions">
          <button className="btn-add-book"><LuBookPlus /> Novo Livro</button>
          <button className="btn-loan"><LuArrowLeftRight /> Nova Requisição</button>
        </div>
      </header>

      <section className="lib-stats">
        <div className="lib-stat-card glass-box">
          <LuLibrary size={24} />
          <div>
            <span>Total de Títulos</span>
            <h4>124</h4>
          </div>
        </div>
        <div className="lib-stat-card glass-box">
          <LuBookOpen size={24} />
          <div>
            <span>Livros Emprestados</span>
            <h4>32</h4>
          </div>
        </div>
        <div className="lib-stat-card glass-box alert">
          <LuClock size={24} />
          <div>
            <span>Devoluções em Atraso</span>
            <h4>5</h4>
          </div>
        </div>
      </section>

      <div className="lib-grid">
        <section className="lib-inventory glass-box">
          <div className="portador">
            <div className="section-header">
              <h3>Catálogo de Livros</h3>
              <div className="search-lib">
                <LuSearch size={16} />
                <input type="text" placeholder="Pesquisar título ou autor..." />
              </div>
            </div>
            <table className="lib-table">
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Autor</th>
                  <th>Categoria</th>
                  <th>Stock</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                {livros.map(book => (
                  <tr key={book.id}>
                    <td className="book-title"><strong>{book.titulo}</strong></td>
                    <td>{book.autor}</td>
                    <td><span className="cat-tag">{book.categoria}</span></td>
                    <td>
                      <span className={`stock-indicator ${book.disponivel === 0 ? 'empty' : ''}`}>
                        {book.disponivel}/{book.total}
                      </span>
                    </td>
                    <td><button className="btn-edit-lib">Editar</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="lib-loans glass-box">
          <h3>Requisições Ativas</h3>
          <div className="loan-list">
            {requisicoes.map((req, i) => (
              <div key={i} className={`loan-item ${req.status}`}>
                <div className="loan-info">
                  <strong>{req.aluno}</strong>
                  <span>{req.livro}</span>
                  <small>Devolução: {req.prazo}</small>
                </div>
                <div className="loan-status">
                  <span className={`badge-${req.status}`}>{req.status}</span>
                  {req.status === 'pendente' && <button className="btn-check"><LuCircleCheck /></button>}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}