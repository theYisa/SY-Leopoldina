import { useEffect } from 'react';
import './Sobre.css';
import { LuQuote, LuTarget, LuHistory, LuGraduationCap, LuAward, LuUsers } from "react-icons/lu";
import CFooter from '../components/CFooter';
import { useTranslation } from 'react-i18next';

export default function Sobre() {
  const {t} = useTranslation()
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visivel');
        }
      });
    });

    document.querySelectorAll('.animar-scroll').forEach(el => observer.observe(el));
  }, []);

  return (
    <div className="sobre-page-viva">
      <header className="sobre-hero-viva">
        <div className="hero-content-viva">
          <span className="fade-in">{t('sobre.founded')}</span>
          <h1 className="slide-up">{t('sobre.title_part1')}<br/> {t('sobre.title_part2')} <span className="gold-text">{t('sobre.title_gold')}</span>.</h1>
        </div>
      </header>

      <section className="secao-proprietario animar-scroll">
        <div className="discurso-wrapper">
          <div className="foto-area">
            <div className="moldura-ouro"></div>
            <img src="art (21).jpg" alt="Propriotário" className="foto-perfil" />
            <div className="estatistica-flutuante">
              <strong>{new Date().getFullYear() - 2002}+ </strong>
              <span>{t('sobre.exp')}</span>
            </div>
          </div>
          <div className="texto-area">
            <LuQuote className="icon-quote" />
            <h2 className="titulo-secao">{t('sobre.title')}</h2>
            <p className="p-destaque"> {t('sobre.quote')}</p>
            <p className='p-notas'> {t('sobre.note')}</p>
            <div className="assinatura-moderna">
              <span className="nome">{t('sobre.name')}</span>
              <span className="cargo">{t('sobre.role')}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="secao-valores animar-scroll">
        <div className="valores-grid">
          <div className="valor-card">
            <LuTarget className="v-icon" />
            <h3>{t('sobre.vision_title')}</h3>
            <p>{t('sobre.vision_text')}</p>
          </div>
          <div className="valor-card principal">
            <div className="lema-viva">
              <span>{t('sobre.character')}</span>
              <span>{t('sobre.innovation')}</span>
              <span>{t('sobre.excellence')}</span>
            </div>
          </div>
          <div className="valor-card">
            <LuAward className="v-icon" />
            <h3>{t('sobre.achievements_title')}</h3>
            <p>{t('sobre.achievements_text')}</p>
          </div>
        </div>
      </section>

      {/* História como uma Timeline Visual */}
      <section className="secao-historia-viva animar-scroll">
        <div className="historia-header">
          <LuHistory className="h-icon" />
          <h2>{t('sobre.title')}</h2>
        </div>
        
        <div className="timeline-viva">
          <div className="timeline-passo">
            <div className="ano">{t('sobre.step1_year')}</div>
            <div className="ponto"></div>
            <div className="conteudo">
              <h4>{t('sobre.step1_title')}</h4>
              <p>{t('sobre.step1_text')}</p>
            </div>
          </div>
          
          <div className="timeline-passo">
            <div className="ano">{t('sobre.step2_year')}</div>
            <div className="ponto"></div>
            <div className="conteudo">
              <h4>{t('sobre.step2_title')}</h4>
              <p>{t('sobre.step2_text')}</p>
            </div>
          </div>

          <div className="timeline-passo">
            <div className="ano">{t('sobre.step3_year')}</div>
            <div className="ponto"></div>
            <div className="conteudo">
              <h4>{t('sobre.step3_title')}</h4>
              <p>{t('sobre.step3_text')}</p>
            </div>
          </div>
        </div>
      </section>

      <CFooter id={'y'}/>
    </div>
  );
}