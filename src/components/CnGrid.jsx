import { Link } from "react-router-dom";
import './CnGrid.css';
import { useTranslation } from "react-i18next";

export default function CnGrid({linkImg, exp, saiba, altImg, texto, onde, nomeClass, função }){
  const {t} = useTranslation()

    return <div className={`nivel-card ${nomeClass}`}>
        <div onClick={função} className="nivel-imagem-cont">
          <img src={linkImg} alt={altImg} />
          <div className="nivel-overlay">
            <span>{exp}</span>
          </div>
        </div>
        <div className="nivel-info">
          <h3>{altImg}</h3>
          <div className="param"><p>{texto}</p></div>
          {nomeClass === 'ativo' ? (
            <div className="botoes-expansao">
              <Link to="/inscricao" className="btn-aplicar">{t('inicial.apply')}</Link>
              <Link to={onde} className="btn-visitar">{t('inicial.more')}</Link>
            </div>
          ) : <Link to={onde} className="link-seta">
            <div className="texto">{saiba}</div>
            <div className="seta"> →</div>
            </Link>}
        </div>
      </div>
}
