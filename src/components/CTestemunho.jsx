export default function CTestemunho({testemunho, nome, pos, linha}){
    return <div className={`card-testemunho ${linha ? 'destaque-gold' : ''}`}>
      <div className="aspas">“</div>
      <p>{testemunho}</p>
      <div className="autor-info">
        <strong>{nome}</strong>
        <span>{pos}</span>
      </div>
  </div>
}