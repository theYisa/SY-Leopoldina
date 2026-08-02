import { LuFacebook, LuInstagram, LuLinkedin, LuYoutube } from "react-icons/lu";
import { Link } from "react-router-dom"
import './CFooter.css'
import '../i18n';
import { useTranslation } from "react-i18next";

export default function CFooter({id}){
  const {t} = useTranslation();

      const fServices = [
      {id: 1, name: t('inicial.fs1'), link: '#' },
      {id: 2, name: t('inicial.fs2'), link: '#' },
      {id: 3, name: t('inicial.fs3'), link: '#' },
      {id: 4, name: t('inicial.fs4'), link: '#' },
      {id: 5, name: t('inicial.fs5'), link: '#' },
    ];
    const fLinks = [
      {id: 1, name: t('inicial.fl1'), link: '#' },
      {id: 2, name: t('inicial.fl2'), link: '#' },
      {id: 3, name: t('inicial.fl3'), link: '#' },
      {id: 4, name: t('inicial.fl4'), link: '#' },
    ];
    const fTouch = [
      {id: 1, name: t('inicial.ft1'), link: '#' },      
      {id: 2, name: t('inicial.ft2'), link: '#' },
      {id: 3, name: t('inicial.ft3'), link: '#' },
      {id: 4, name: t('inicial.ft4'), link: '#' },
      {id: 5, name: t('inicial.ft5'), link: '#' },
    ];
    const fPlatforms = [
      {id: 1, name: <LuFacebook />, link: '#' },
      {id: 2, name: <LuYoutube />, link: '#' },
      {id: 3, name: <LuInstagram />, link: '#' },
      {id: 4, name: <LuLinkedin />, link: '#' },
    ];

    return <div className={`footer ${id}`}>
              <div className="f-divider"></div>
              <div className="f-main-row">
                    <div className="f-columnFirst">
                        <h2 className="f-fullName">{t('inicial.schNameCap')}</h2>
                        <div className="f-est">EST. 2007</div>
                    </div>
                    <div className="f-other-columns">
                        <div className="f-column">
                            <h3>{t('inicial.fs')}</h3>
                            {fServices.map((e, i)=>{
                                return <Link key={i} className="footer-link" to={e.link}>{e.name}</Link>
                            })}
                        </div>
                        <div className="f-column">
                            <h3>{t('inicial.fl')}</h3>
                            {fLinks.map((e, i)=>{
                                return <Link key={i} className="footer-link" to={e.link}>{e.name}</Link>
                            })}
                        </div >
                        <div className="f-column">
                            <h3>{t('inicial.ft')}</h3>
                            {fTouch.map((e, i)=>{
                                return <Link key={i} className="footer-link" to={e.link}>{e.name}</Link>
                            })}
                    </div>
                </div>
              </div>
              <div className="f-row-bottom">
                    <div className="bottom-container">
                      <div className="legal-info">
                        <p>© {new Date().getFullYear()} {t('inicial.schNameNor')} (EEIL)</p>
                        <Link className="statement">{t('inicial.statementDis')}</Link>
                        <p>{t('inicial.contact')} +245 95 608 7676</p>
                      </div>
                      <div className="f-socials">
                        {fPlatforms.map((e, i)=>{
                            return <Link key={i} className="social-icon" to={e.link}>{e.name}</Link>
                        })}
                      </div>
                      <div className="developer-tag">
                        <p className="etc"><span className="theE">E</span>T<span className="theC">C</span></p>
                        <p className="subEtc">Easy<br/>Tech<br/>Comm</p>
                      </div>

                    </div>
                </div>
            </div>
}