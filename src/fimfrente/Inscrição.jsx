import { useState } from 'react';
import './Inscricao.css';
import { LuUser, LuBookOpen, LuMapPin, LuSend, LuUsers, LuCamera } from "react-icons/lu";
import CFooter from '../components/CFooter';
import { useTranslation } from 'react-i18next';

export default function Inscricao() {
  const [nivel, setNivel] = useState("");
  const isEscolar = nivel === "infantil" || nivel === "primario" || nivel === "secundario";
  const [idGen, changeIdGen] = useState(false);
  const {t} = useTranslation();

  const [dadosDoAluno, trocoDadosDoAlunos] = useState({
    'foto': '', 'nome': '', 'apelido': '', 'nacimentoData': '', 'naturalDe': '', 'sector': '', 'morada': '', 
    'idade': '', 'escolaridadeAtual': '', 'estadoCivil': '', 'profissão': '', 'nomePai': '', 'nomeMae': '', 
    'contactoPrincipal': '', 'nomeResponsável': '', 'grauParentesco': '', 'contactoEmergência': '', 'email': '',
    'alunoID': '', 'pagamento': '', 'secretariaNome': '', 'dataInscricao': ''
  });

  function mudarTextos(conteudo){
    const {value, name} = conteudo.target;
    trocoDadosDoAlunos({...dadosDoAluno, [name]: value});
  }
  function mudarFoto(conteudo){
    const fotoUrl = conteudo.target.files[0];
    const reader = new FileReader();
    reader.onloadend = ()=> trocoDadosDoAlunos({...dadosDoAluno, foto: reader.result});
    reader.readAsDataURL(fotoUrl);
  }


  const opcoes = [
    {label: t('inscricao.ins'), value: ''},
    {label: t('inscricao.ins1'), value: "infantil"},
    {label: t('inscricao.ins2'), value: "primario"},
    {label: t('inscricao.ins3'), value: "secundario"},
    {label: t('inscricao.ins4'), value: "portugues"},
    {label: t('inscricao.ins5'), value: "executivo"},
  ];
  const geraiAluno = [
    {data: '', tipo: 'file', req: true, value: 'foto', nome: t('inscricao.ins_photo')},
    {data: '', tipo: 'text', req: true, value: 'nome', nome: t("inscricao.ins_nome")},
    {data: '', tipo: 'text', req: true, value: 'apelido', nome: t("inscricao.ins_apelido")},
    {data: '', tipo: 'text', req: true, value: 'nacimentoData', nome: t("inscricao.ins_nasc")},
    {data: '', tipo: 'text', req: true, value: 'naturalDe', nome: t("inscricao.ins_nat")},
    {data: '', tipo: 'text', req: true, value: 'sector', nome: t("inscricao.ins_sec")},
    {data: '', tipo: 'text', req: true, value: 'morada', nome: t("inscricao.ins_morada")},
    {data: '', tipo: 'text', req: true, value: 'idade', nome: t('inscricao.ins_sexo')},
    {data: '', tipo: 'text', req: true, value: 'idade', nome: t('inscricao.ins_idade')},
    {data: '', tipo: 'text', req: true, value: 'escolaridadeAtual', nome: t('inscricao.ins_esc')},
    {data: '', tipo: 'text', req: true, value: 'estadoCivil', nome: t('inscricao.ins_est')},
    {data: '', tipo: 'text', req: true, value: 'profissão', nome: t('inscricao.ins_prof')}
  ];
  const familiaAluno = [
    {dado: '', tipo: 'text', req: true, value: 'nomePai', nome: t('inscricao.ins_pai')},
    {dado: '', tipo: 'text', req: true, value: 'nomeMae', nome: t('inscricao.ins_mae')},
    {dado: '', tipo: 'tel', req: true, value: 'contactoPrincipal', nome:  t('inscricao.ins_cont')},
  ];
  const encarregado = [
    { dado: '', req: true, tipo: 'text', value: 'nomeResponsável', nome: t('inscricao.ins_resp')},
    { dado: '', req: true, tipo: 'text', value: 'grauParentesco', nome: t('inscricao.ins_grau')},
    { dado: '', req: true, tipo: 'text', value: 'contactoEmergência', nome: t('inscricao.ins_emerg')},
    { dado: '', req: true, tipo: 'email',value: 'email', nome: t('inscricao.ins_email')},
  ];

  return (
    <div className="inscricao-page">
      <header className="inscricao-header">
        <h1>{t('inscricao.ins_title')}</h1>
        <p>{t('inscricao.ins_subtitle')}</p>
      </header>
      <div className="divider"></div>

      <div className="form-container-viva">
        <form className="form-dinamico">

          <div className="form-section">
            <h3 className="section-title"><LuBookOpen /> Escolha o Nível de Ensino</h3>
            <select className="input-viva" value={nivel} onChange={(e) => setNivel(e.target.value)} required>
              {opcoes.map(e=><option value={e.value}>{e.label}</option>)}</select>
          </div>
          <div className="form-section">
            <h3 className="section-title"><LuUser /> Dados do Aluno</h3>
            <div className="grid-inputs">
              {geraiAluno.map((e,i)=> i == 0 ? <label htmlFor='passaporte' className='input-viva foto'> {dadosDoAluno.foto ? <img src={dadosDoAluno.foto} className='fotoAtual'/> 
               :  <div style={{ display: 'flex', flexDirection: 'column', paddingTop: '20%', gap: '10px', alignItems: ' center'}}><LuCamera style={{color: 'grey'}} size={30} /><p>{t('inscricao.ins_photo')}</p></div>}
                  <input style={{ display: 'none'}} name={e.value} onChange={mudarFoto} id='passaporte' type={e.tipo} className='input-viva foto' /> </label>
               : i < 7 ? <input name={e.value} onChange={mudarTextos} type={e.tipo} placeholder={e.nome} className='input-viva' required={e.req} /> 
               : i == 7 ? <select name={e.value} onChange={mudarTextos} className="input-viva"> <option value="">{e.nome}</option> <option value="M">{t('inscricao.ins_masc')}</option> <option value="F">{t('inscricao.ins_fem')}</option> </select>

               : !isEscolar && nivel != ''? <input name={e.value} onChange={mudarTextos} type={e.tipo} placeholder={e.nome} className="input-viva" required={e.req} /> : '')}
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title"><LuUsers /> {t('inscricao.ins_sec3')}</h3>
            <div className="grid-inputs"> {familiaAluno.map((e=> <input name={e.value} onChange={mudarTextos} type={e.tipo} placeholder={e.nome} className="input-viva" required={e.req}/>))} </div>
          </div>

          {isEscolar && (
            <div className="form-section encarregado-alerta">
              <h3 className="section-title"><LuUsers /> {t('inscricao.ins_sec4')}</h3>
              <div className="grid-inputs"> {encarregado.map(e=> <input name={e.value} onChange={mudarTextos} type={e.tipo} placeholder={e.nome} className="input-viva" required={e.req} />)} </div>
            </div>
          )}

          <div className="form-section adm-area">
            <h3 className="section-title"><LuMapPin /> {t('inscricao.ins_sec5')}</h3>
            <div className="grid-inputs">
              <div className="gerar">
                <div className="gerar-btn" onClick={changeIdGen}><p>{t('inscricao.ins_auto')}</p></div>
                <input name='alunoID' onChange={mudarTextos} type="text" placeholder={t('inscricao.alunoId')} className="input-viva" title="Gerar Automaticamente Aluno-ID"  readOnly />
              </div>
              <select name='pagamento' onChange={mudarTextos} className="input-viva"><option value="trimestral">{t('inscricao.ins_tri')}</option> <option value="mensal">{t('inscricao.ins_men')}</option> </select>
              <input name='secretariaNome' onChange={mudarTextos} type="text" placeholder={t('inscricao.ins_secr')} className="input-viva" />
              <input name='dataInscricao' onChange={mudarTextos} type="date" className="input-viva" title="Data de Inscrição" />
            </div>
          </div>

          <button type="submit" className={`btn-enviar-inscricao ${idGen? 'gerado': ''}`}>
            {t('inscricao.ins_btn')} <LuSend />
          </button>
        </form>
      </div>
      <CFooter id={'t'}/>
    </div>
  );
}