import React from 'react';
import { LuLibrary, LuDownload, LuSearch, LuBookOpen, LuUser } from "react-icons/lu";

export default function Alu4() {
  const materiais = [
    { 
      titulo: "Geografia da Guiné-Bissau", 
      autor: "Prof. Alberto", 
      desc: "Guia completo sobre relevo e clima regional.",
      capa: "/art (2).jpg",
      nivel: "10º Ano",
      color: "#4361ee"
    },
    { 
      titulo: "Introdução à Programação", 
      autor: "Eng. Yisa", 
      desc: "Lógica de programação e algoritmos iniciais.",
      capa: "/art (3).jpg",
      nivel: "12º Ano",
      color: "#1e293b"
    }
  ];

  return (
    <div className="library-container fade-in">
      <div className="lib-header">
        <h2 className="section-title"><LuLibrary /> Biblioteca Digital</h2>
        <div className="search-bar">
          <LuSearch />
          <input type="text" placeholder="Pesquisar livros ou materiais..." />
        </div>
      </div>

      <div className="library-grid-v2">
        {materiais.map((livro, index) => (
          <div key={index} className="book-card-premium">
            <div className="book-cover-container">
              <img src={livro.capa} alt={livro.titulo} className='book-cover-img' />
              <div className="level-badge">{livro.nivel}</div>
            </div>
            <div className="book-info-v2">
              <h4>{livro.titulo}</h4>
              <div className="author-tag">
                <LuUser size={14}/> <span>{livro.autor}</span>
              </div>
              <p className="book-desc">{livro.desc}</p>
              <button className="btn-dl-v2">
                <LuDownload /> Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}