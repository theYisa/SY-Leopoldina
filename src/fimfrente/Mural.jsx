import React, { useEffect, useState } from 'react';
import { LuX, LuBookOpen, LuArrowRight } from "react-icons/lu";
import './Mural.css';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Mural() {
  const [revistaAberta, setRevistaAberta] = useState(null);
  const { hash } = useLocation();

  useEffect(()=>{
    const idUrl = hash.replace('#', '');
    const revEncontrada = listaRevistas.find((r)=> r.id === idUrl);
    if (revEncontrada){
      setRevistaAberta(revEncontrada);
    }
    const elemento = document.getElementById(idUrl);
        if (elemento) { elemento.scrollIntoView({ behavior: 'smooth' });} 
  }, [])

  const listaRevistas = [
    {
      id: '1',
      titulo: "Graduação 2026",
      capa: "art (17).jpg",
      data: "Abril 2026",
      categoria: "Evento",
      resumo: "A celebração épica da nossa mais recente turma de graduados...",
      conteudoCompleto: "Nesta edição, exploramos os momentos mais emocionantes da formatura 2026. Das lágrimas dos pais aos discursos inspiradores dos alunos. A Leopoldina continua a pavimentar o caminho para o sucesso global de nossos estudantes em Bissau."
    },
    {
      id: '2',
      titulo: "Inovação Tech",
      capa: "art (5).jpg",
      data: "Março 2026",
      categoria: "Educação",
      resumo: "Conheça o novo laboratório que está mudando o ensino...",
      conteudoCompleto: "A tecnologia é o coração da Golden Heritage. Inauguramos o laboratório de robótica mais moderno da região, focado em Flutter, React e Inteligência Artificial."
    },
    {
      id: '3',
      titulo: "Elite do Desporto",
      capa: "art (3).jpg",
      data: "Fevereiro 2026",
      categoria: "Desporto",
      resumo: "Nossa equipe de futebol conquista o troféu regional...",
      conteudoCompleto: "O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento. O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento. O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento."
    },
    {
      id: '4',
      titulo: "Aberta de Candidatura",
      capa: "art (6).jpg",
      data: "Decembro 9 2026",
      categoria: "Inscrição",
      resumo: "Nossa equipe de futebol conquista o troféu regional...",
      conteudoCompleto: "O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento. O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento. O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento.O desporto ensina disciplina e caráter. Veja como nossa equipe venceu o campeonato inter-escolar com garra e talento."
    }
  ];

  return (
    <section className="mural-digital">
      <div className="mural-intro"> 
        <span className="badge-live">Live Now</span>
        <h2>Mural de Destaques</h2>
        <p>Explore as edições da nossa revista escolar</p>
      </div>

      <div className="revistas-grid">
        {listaRevistas.map((revista) => (
          <div key={revista.id} id={revista.id} className="revista-card" onClick={() => setRevistaAberta(revista)} >
            <div className="capa-wrapper">
              <img src={revista.capa} alt={revista.titulo} />
              <div className="capa-overlay">
                <LuBookOpen className="icon-read" />
                <span>Ler Revista</span>
              </div>
            </div>
            <div className="revista-info">
              <small>{revista.categoria} | {revista.data}</small>
              <h3>{revista.titulo}</h3>
              <p>{revista.resumo}</p>
            </div>
          </div>
        ))}
      </div>

      {revistaAberta && (
        <div className="revista-modal-overlay">
          <div className="revista-modal-content">
            <button className="btn-fechar" onClick={()=> setRevistaAberta(null)}> <LuX /> </button>
            
            <div className="modal-layout">
              <div className="modal-img">
                <img src={revistaAberta.capa} alt={revistaAberta.titulo} className='real-img'/>
              </div>
              <div className="modal-texto">
                <span className="tag-azul">{revistaAberta.categoria}</span>
                <h2>{revistaAberta.titulo}</h2>
                <small className="data-txt">{revistaAberta.data}</small>
                <div className="corpo-texto">
                  <p>{revistaAberta.conteudoCompleto}</p>
                </div>
                <button className="btn-compartilhar">
                  Partilhar Notícia <LuArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) }
    </section>
  );
}