import React from 'react';
import { LuWallet, LuDownload, LuUpload, LuHistory } from "react-icons/lu";

export default function Alu3() {
  // Simulação de dados que virão da API
  const historico = [
    { mes: "Março", valor: "25.000 XOF", data: "05/03/2026", status: "Pago" },
    { mes: "Fevereiro", valor: "25.000 XOF", data: "02/02/2026", status: "Pago" },
    { mes: "Janeiro", valor: "25.000 XOF", data: "10/01/2026", status: "Pago" },
  ];

  return (
    <div className="finance-container fade-in">
      <h2 className="section-title"><LuWallet /> Gestão Financeira</h2>
      
      {/* CARD DE STATUS ATUAL */}
      <div className="finance-card-main">
        <div className="balance-info">
          <label>Propina de Abril</label>
          <h1>25.000 XOF</h1>
          <span className="status-label pending">Aguardando Pagamento</span>
        </div>
        <button className="btn-upload-talão">
          <LuUpload /> Enviar Talão de Depósito
        </button>
      </div>

      {/* LISTA DE HISTÓRICO DE PAGAMENTOS */}
      <div className="history-section">
        <h3><LuHistory /> Histórico de Pagamentos</h3>
        <div className="history-list">
          {historico.map((pago, index) => (
            <div key={index} className="history-item">
              <div className="item-main">
                <strong>Propina de {pago.mes}</strong>
                <span>Pago em: {pago.data}</span>
              </div>
              <div className="item-value">
                <span className="price">{pago.valor}</span>
                <button className="btn-receipt" title="Baixar Recibo"><LuDownload /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}