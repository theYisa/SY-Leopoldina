import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LuCircleCheck, LuClock, LuWallet, LuInfo, LuCalendar, LuDoorOpen, LuDoorClosed, LuChevronDown } from "react-icons/lu";
import './CNivel.css';
import CFooter from '../components/CFooter';
import { t } from 'i18next';

const FotoMutante = ({ fotos }) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % fotos.length);
    }, 4000); // Muda a cada 4 segundos
    return () => clearInterval(interval);
  }, [fotos]);

  return (
    <div className="foto-wrapper animada">
      <img src={fotos[index]} alt="Instalação da Escola" className="foto-sketch" />
      <div className="sketch-overlay"></div>
    </div>
  );
};

export default function CNivel() {
  const { hash } = useLocation();
  const [aberto, setAberto] = useState(null);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setAberto(id); // Abre automaticamente a seção vinda do link
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [hash]);

  const toggleNivel = (id) => {
    setAberto(aberto === id ? null : id);
  };

  const dadosNiveis = [
  {
    id: "infantil",
    titulo: t('inscricao.ins1'),
    status: t('niveis.st_aberto'),
    inicio: `Setembro ${new Date().getFullYear()}`,
    preco: `15.000 XOF / ${t('niveis.mes')}`,
    descricao: t('niveis.n1_desc'),
    condicoes: t('niveis.n1_cond', { returnObjects: true }), // Retorna o array do JSON
    processo: t('niveis.n1_proc'),
    fotos: ["arts (1).jpeg", "arts (2).jpeg", "art (22).jpg"]
  },
  {
    id: "primario",
    titulo: t('inscricao.ins2'),
    status: t('niveis.st_vagas'),
    inicio: `Setembro ${new Date().getFullYear()}`,
    preco: "45.000 XOF / Mês",
    descricao: t('niveis.n2_desc'),
    condicoes: t('niveis.n2_cond', { returnObjects: true }),
    processo: t('niveis.n2_proc'),
    fotos: ["arts (3).jpeg", "arts (4).jpeg", "art (13).jpg"]
  },
  {
    id: "secundario",
    titulo: t('inscricao.ins3'),
    status: t('niveis.st_aberto'),
    inicio: `Setembro ${new Date().getFullYear()}`,
    preco: "55.000 XOF / Mês",
    descricao: t('niveis.n3_desc'),
    condicoes: t('niveis.n3_cond', { returnObjects: true }),
    processo: t('niveis.n3_proc'),
    fotos: ["art (3).jpg", "art (5).jpg"]
  },
  {
    id: "portugues",
    titulo: t('inscricao.ins4'),
    status: t('niveis.st_insc'),
    inicio: `Junho ${new Date().getFullYear()}`,
    preco: "21.000 XOF / Módulo",
    descricao: t('niveis.n4_desc'),
    condicoes: t('niveis.n4_cond', { returnObjects: true }),
    processo: t('niveis.n4_proc'),
    fotos: ["arts (9).jpeg", "arts (10).jpeg", "art (15).jpg"]
  },
  {
    id: "executivo",
    titulo: t('inscricao.ins5'),
    status: t('niveis.st_fecha'),
    inicio: `Janeiro ${new Date().getFullYear() + 1}`,
    preco: "25.000 XOF / Mês",
    descricao: t('niveis.n5_desc'),
    condicoes: t('niveis.n5_cond', { returnObjects: true }),
    processo: t('niveis.n5_proc'),
    fotos: ["arts (9).jpeg", "art (21).jpg", "art (16).jpg"]
  }
];

  return (
    <div className="niveis-detalhe-page">
      <header className="detalhe-hero">
        <h1 className="slide-up">{t('niveis.prog_hero')}</h1>
        <p className="slide-up-delayed">{t('niveis.prog_sub')}</p>
      </header>

      <div className="accordion-container">
        {dadosNiveis.map((nivel) => (
          <section key={nivel.id} id={nivel.id} className={`nivel-item ${aberto === nivel.id ? 'aberto' : 'fechado'}`}>
            <div className="nivel-header-click" onClick={() => toggleNivel(nivel.id)}>
              <div className="header-main">
                <span className="numero-label">0{dadosNiveis.indexOf(nivel) + 1}</span>
                <h2>{nivel.titulo}</h2>
              </div>
              <div className="header-meta">
                <div className={`status-tag ${nivel.status === 'Fechado' || nivel.status === 'Closed' ? 'closed' : nivel.status === 'Limited Seats' || nivel.status === 'Inscrições Abertas' ? 'pend' : 'open'}`}>
                  {nivel.status}
                </div>
                <LuChevronDown className="icon-seta" />
              </div>
            </div>

            <div className="nivel-content-wrapper">
              <div className="nivel-grid-conteudo">
                <div className="coluna-texto">
                  <div className="bloco-info">
                    <div className="info-card"> <LuCalendar /> <span>{t('niveis.prog_inicio')}: {nivel.inicio}</span></div>
                    <div className="info-card"> <LuWallet /> <span>{nivel.preco}</span> </div>
                  </div>
                  <div className="bloco">
                    <h3><LuInfo /> {t('niveis.sobre')}</h3>
                    <p>{nivel.descricao}</p>
                  </div>
                  <div className="bloco">
                    <h3><LuCircleCheck /> {t('niveis.prog_adm')}</h3>
                    <ul> {nivel.condicoes.map((c, i) => <li key={i}>{c}</li>)} </ul>
                  </div>
                </div>

                <div className="coluna-midia">
                  {/* Aqui as fotos mudam sozinhas */}
                  <FotoMutante fotos={nivel.fotos} />
                  
                  <div className="processo-card">
                    <h4>{t('niveis.prog_proc_title')}</h4>
                    <p>{nivel.processo}</p>
                    <div className="botoes-grupo">
                      <Link to='/inscricao' className="btn-main">{t('niveis.prog_btn_cand')}</Link>
                      <Link className="btn-sub">{t('niveis.prog_btn_guia')}</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
      <CFooter id={'g'}/>
    </div>
  );
}