import { Link, Outlet } from "react-router-dom";
import CFooter from "./components/CFooter";
import './App.css'
import { useEffect, useRef, useState } from "react";
import { Squash } from "hamburger-react";
import { LuMailOpen, LuMapPinCheck, LuPhoneCall, LuSearch } from "react-icons/lu";
import CSearch from './components/CSearch';
import CnGrid from "./components/CnGrid";
import './i18n';
import { useTranslation } from "react-i18next";
import CTestemunho from "./components/CTestemunho";
import Rodaatopo from './fimfrente/Rodaatopo'

export default function App(){
  const [bg, changeBg] = useState(0);
  const [scrollMax, changeScrollMax] = useState(false);
  const [navActive, changeNav] = useState(false);
  const [contactShow, changeContShow] = useState(false);
  const [mostNivel, changeNivel] = useState(null);
  const [lang, changeLang] = useState('PR');
  const {t, i18n} = useTranslation();
  const [isOpen, changeIsOpen] = useState(false);

  function changeLanguage (lang){
    i18n.changeLanguage(lang);
  }
  useEffect(()=>{
    const timer = setInterval(() => {
      changeBg((prev)=> (prev + 1) % 2);
    }, 5000);
    return ()=> clearInterval(timer);
  }, []);
  useEffect(()=>{
    function scrollController(){
      if (window.scrollY > 115){
      changeScrollMax(true);
    } else {
      changeScrollMax(false);
    }}
    window.addEventListener('scroll', scrollController);
    ()=> window.removeEventListener('scroll', scrollController);
  }, []);

  const navCampoDir = [
    {name: t('inicial.nc1'), link: '#jornada'},
    {name: t('inicial.nc2'), link: '/nivel#portugues'},
    {name: t('inicial.nc3'), link: '/nivel#executivo'},
    {name: t('inicial.nc4'), link: '/nivel#secundario'},
    {name: t('inicial.nc5'), link: '/nivel#primario'},
    {name: t('inicial.nc6'), link: '/nivel#infantil'},
    {name: t('inicial.nc7'), link: '/mural'},
    {name: t('inicial.nc8'), link: '/sobre'},
    {name: t('inicial.nc9'), link: '#'},
    {name: t('inicial.nc10'), link: '#'},
  ];
  const navCampoEsq = [
    {name: t('inicial.nc11'), link: '/login'}, 
    {name: t('inicial.nc12'), link: '/login'},
    {name: t('inicial.nc13'), link: '/glogin'},
    {name: t('inicial.nc14'), link: '/inscricao'},
    {name: t('inicial.nc15'), link: '/nivel'},
  ];
  const contNivéis = [
    {img: "art (22).jpg", alt: t('inicial.n1'), texto: t('inicial.ncont1'), link: "/nivel#infantil"},
    {img: "art (15).jpg", alt: 'Escola de Língua Portuguesa', texto: 'Domine o idioma local e oficial com metodologia dinâmica e imersiva.', link: "/nivel#portugues"},
    {img: "art (16).jpg", alt: 'Cursos Executivos', texto: 'Formação em Secretariado e Gestão para impulsionar sua carreira profissional.', link: "/nivel#executivo"},  
    {img: "art (13).jpg", alt: t('inicial.n2'), texto: t('inicial.ncont2'), link: "/nivel#primario"},
    {img: "art (18).jpg", alt: t('inicial.n3'), texto: t('inicial.ncont3'), link: "/nivel#secundario"},
  ];
  const contDizer = [
    {testemunho: t('inicial.tst1'), nome: 'Maria Silva', pos: t('inicial.pos1')},
    {testemunho: t('inicial.tst2'), nome: 'Carlos Júnio', pos: t('inicial.pos2') },
    {testemunho: t('inicial.tst3'), nome: 'Prof. Amadu', pos: t('inicial.pos3') }
  ];
  const noticías = [
    {img: "art (17).jpg", alt: "Graduação", data:t('inicial.data'), cabeçalho:t('inicial.cer'), notas: t('inicial.new')},
    {img: "art (3).jpg", alt: "Desporto",  cabeçalho:t('inicial.des'), notas:t('inicial.tie')},
    {img: "art (5).jpg", alt: "Laboratório", cabeçalho:t('inicial.inn'), notas:t('inicial.innCont')},
    {img: "art (17).jpg", alt: "Graduação", cabeçalho:t('inicial.cer'), notas:t('inicial.new')},
    {img: "art (18).jpg", alt: "Graduação", cabeçalho:t('inicial.cer'), notas:t('inicial.new')}
  ];

  return<>
  <Rodaatopo />
  <div className='full-body'>  
    
    
    <div className='fundo'>
       
       <div className="imagemFundo"> <img src={`art (${bg+1}).jpg`} key={bg} className="imagem" /> </div>
       
       <div className={`textoFundo ${scrollMax ? 'scrolledBeyond' : ''}`}>         
        <div className={`superior ${scrollMax ? 'scrollBeyond' : ''}`}>
          <div className="esquerda">
            <div onClick={()=> {changeLang('PR'); changeLanguage('pt')}} className={`ciclo ${lang=='PR' ? 'completar' : ''}`}> <p>PR</p></div>
            <div onClick={()=> {changeLang('EN'); changeLanguage('en')}} className={`ciclo ${lang=='EN' ? 'completar' : ''}`}><p>EN</p></div>
            <div className="linha-cont" onClick={()=> changeContShow(!contactShow)}><p>{t('inicial.contact')}</p> <div className="linha"></div> </div>
            <div className={`nossoContato ${contactShow ? 'active' : ''}`}>
              <div className="contato-item"> <LuPhoneCall className="icon-gold" /> <span>+245 96 626 7224</span> </div>
              <div className="contato-item"> <LuMailOpen className="icon-gold" /> <span>info@leopoldina.gw</span> </div>
              <div className="contato-item"> <LuMapPinCheck className="icon-gold" /> <span>Manjejem, Bissau, Guiné-Bissau</span> </div>
            </div>
          </div>
          <div className="centro">
            <img src="Leo Logo.jpg" className="logo"/>
            <h3>{t('inicial.schNameShort')}</h3>
            <p>{t('inicial.of')} BISSAU</p>
          </div>
          <div className="direita">
            <div className="container">
              <div className="linha-cont menu" onClick={()=> changeNav(!navActive)}>
                <p>Menu</p> 
                <div className="linha"></div> 
              </div>
            </div>
            <Link onClick={()=> changeIsOpen(true)} className="pesquisar"><LuSearch size='1.2rem' className='pesquisar'/></Link>
            <div className="hidden"> <Squash toggled={navActive} toggle={changeNav} className='toggleBtn'/> </div>
          </div>
      </div>
      <CSearch isOpen={isOpen} isClose={()=> changeIsOpen(false)} />
      {scrollMax && <div className="replica"></div> }
      <div className="inferior">
        <img src="Leo Logo.jpg" className="logo hid"/>
        <p>{t('inicial.welcome')}</p>
        <h1>{t('inicial.schNameNor')}</h1>
      </div>
    </div>
    {navActive && < div onClick={()=> changeNav(false)} className="menu-overlay"></div>}
    <div className={`menu-full ${navActive ? 'ativa' : ''}`}>
       <div className="menu-cont">
         <div className="esq">
           <h4 style={{ color: 'var(--light-small)', marginBottom: '20px', fontSize: '1.4rem', letterSpacing: '3px' }}>
              {t('inicial.institution') || 'INSTITUIÇÃO'}</h4>
              {navCampoDir.map((e,i)=> <Link key={i} to={e.link} className="navs es">{e.name}</Link>)}</div>
          <div className="dir">
              <h4 style={{ color: 'var(--light-gold)', marginBottom: '20px', fontSize: '1.5rem', letterSpacing: '3px' }}>{t('inicial.academic') || 'PORTÁIS'}</h4>
              {navCampoEsq.map((e,i)=> <Link key={i} to={e.link} className="navs dr">{e.name}</Link>)}</div>
        </div>
     </div>
  </div>

  <section className="introdução">
    <div className="intro-container">
      <div className="intro-texto">
        <span className="subtitulo-bege">{t('inicial.fullWelcome')}</span>
        <h2>{t('inicial.motto')}</h2>
        <p>{t('inicial.about')}</p>
        <Link to="/sobre" className="botao-descobrir">{t('inicial.discover')}</Link>
      </div> 
      <div className="intro-imagem">
        <div className="moldura-decorativa"> </div> 
        <img src="art (3).jpg" alt="Estudantes" className="imagem-destaque" /> 
      </div>
    </div>
  </section>

  <section className="niveis-ensino">
    <div className="niveis-header">
      <h2 className="titulo-serif">{t('inicial.levels')}</h2>
      <div className="divisoria-ouro"></div>
    </div>
    <div className="niveis-grid">{contNivéis.map((e, i)=> <CnGrid altImg={e.alt} linkImg={e.img} função={()=> changeNivel(mostNivel === i ? null : i)} nomeClass={mostNivel === i ? 'ativo': ''} exp={t('inicial.explorar')} saiba={t('inicial.saiba')} onde={e.link} texto={e.texto} />)}</div>
  </section>

  <section className="stats-bar">
    <div className="stat-item"><h2>20+</h2><p>{t('inicial.years')}</p></div>
    <div className="stat-item"><h2>100%</h2><p>{t('inicial.rate')}</p></div>
    <div className="stat-item"><h2>45</h2><p>{t('inicial.qty')}</p></div>
    <div className="stat-item"><h2>15+</h2><p>{t('inicial.atv')}</p></div>
  </section>

  <section className="mural-destaques">
    <div className="mural-header">
      <h2 className="titulo-serif">{t('inicial.vida')}</h2>
      <p>{t('inicial.acon')}</p>
    </div>
    <div className="mural-grid">
      <div className="noticia-principal">
        <div className="noticia-img-wrapper">
          <Link to='/mural#1'><img src={noticías[0].img} alt={noticías[0].alt} /></Link>
          <span className="tag-categoria">Evento</span>
        </div>
        <div className="noticia-conteudo">
          <small>{noticías[0].data}</small>
          <h3>{noticías[0].cabeçalho}</h3>
          <p>{noticías[0].notas}</p>
        </div>
      </div> 
      <div className="noticia-lista">
      {noticías.map((e,i)=> i==0? null
      : <Link className="notas" to={`/mural#${i+1}`}> 
          <div className="noticia-item-mini"> 
            <img src={e.img} alt={e.img} />
            <div> <small>{e.cabeçalho}</small> <h4>{e.notas}</h4> </div>
          </div>
        </Link> 
      )}</div>
    </div>
  </section>

<section className="secao-testemunhos">
  <div className="testemunhos-header">
    <span className="subtitulo-bege">{t('inicial.voz')}</span>
    <h2 className="titulo-serif">{t('inicial.dizem')}</h2>
  </div>
    <div className="testemunhos-grid">
      {contDizer.map((e, i)=> <CTestemunho linha={i == 1} nome={e.nome} pos={e.pos} testemunho={e.testemunho}/>)}
    </div>  
</section>

<section id="jornada" className="secao-inscricoes">
  <div className="inscricoes-content">
    <div className="inscricoes-texto">
      <h2>{t('inicial.pronto')}</h2>
      <p>{t('inicial.arbetas')}</p>
    </div>
    <div className="inscricoes-botoes">
      <Link to="/inscricao" className="btn-primario">{t('inicial.apply')}</Link>
      <Link to="/nivel" className="btn-secundario">User Login</Link>
    </div>
  </div>
</section>

  </div>
  <CFooter id={''}/>
  </>  
}