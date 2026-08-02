import { useState } from 'react';
import { LuTrendingUp, LuTrendingDown, LuCirclePlus, LuReceipt, LuSearch, LuDollarSign, LuFilter } from 'react-icons/lu';

export default function Gfinance() {
  const [transacaoTipo, setTransacaoTipo] = useState('todas');

  const resumo = [
    { label: "Receita Total", valor: "D1,250,000", icon: <LuTrendingUp />, color: "green" },
    { label: "Despesas/Salários", valor: "D840,000", icon: <LuTrendingDown />, color: "red" },
    { label: "Saldo em Caixa", valor: "D410,000", icon: <LuDollarSign />, color: "blue" },
  ];

  return (
    <div className="fin-page">
      <header className="fin-header">
        <div className="header-info">
          <h2>Gestão Financeira</h2>
          <p>Monitoramento de receitas, pagamentos de propinas e fluxo de caixa.</p>
        </div>
        <div className="fin-actions">
          <button className="btn-expense"><LuCirclePlus /> Registar Despesa</button>
          <button className="btn-revenue"><LuCirclePlus /> Novo Pagamento</button>
        </div>
      </header>
      <section className="fin-summary">
        {resumo.map((r, i) => (
          <div key={i} className={`fin-card glass-box ${r.color}`}>
            <div className="fin-card-icon">{r.icon}</div>
            <div className="fin-card-data">
              <span>{r.label}</span>
              <h3>{r.valor}</h3>
            </div>
          </div>
        ))}
      </section>
      <div className="fin-content-grid">
        <section className="transactions glass-box">
          <div className="guardar">
            <div className="section-header">
            <h3>Transações Recentes</h3>
            <div className="table-filters">
              <div className="search-fin">
                <LuSearch size={14}/>
                <input type="text" placeholder="Recibo ou Nome..." />
              </div>
              <button className="btn-filter"><LuFilter size={14}/></button>
            </div>
          </div>

          <table className="fin-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>18 Abr</td>
                <td>Propina - Mamadu B.</td>
                <td>Receita</td>
                <td className="val-in">+ D15,000</td>
                <td><span className="st-paid">Pago</span></td>
                <td><button className="btn-print"><LuReceipt size={14}/></button></td>
              </tr>
              <tr>
                <td>17 Abr</td>
                <td>Salário - Prof. Alice</td>
                <td>Salário</td>
                <td className="val-out">- D85,000</td>
                <td><span className="st-paid">Pago</span></td>
                <td><button className="btn-print"><LuReceipt size={14}/></button></td>
              </tr>
              <tr>
                <td>15 Abr</td>
                <td>Manutenção Internet</td>
                <td>Utility</td>
                <td className="val-out">- D12,000</td>
                <td><span className="st-pending">Pendente</span></td>
                <td><button className="btn-print"><LuReceipt size={14}/></button></td>
              </tr>
            </tbody>
          </table>
          </div>
        </section>
        <aside className="debtors-list glass-box">
          <h3>Propinas em Atraso</h3>
          <p>Alunos com mais de 15 dias de atraso.</p>
          <div className="debtor-items">
            {[
              { nome: "Sene Cassamá", valor: "D30,000", turma: "7ª A" },
              { nome: "Augusto I.", valor: "D15,000", turma: "9ª B" },
              { nome: "Fatima B.", valor: "D45,000", turma: "12ª A" }
            ].map((d, i) => (
              <div key={i} className="debtor-card">
                <div className="d-info">
                  <strong>{d.nome}</strong>
                  <span>{d.turma}</span>
                </div>
                <div className="d-value">
                  <span className="amt">{d.valor}</span>
                  <button className="btn-remind">Cobrar</button>
                </div>
              </div>
            ))}
          </div>
          <button className="view-all-debts">Ver Relatório Completo</button>
        </aside>
      </div>
    </div>
  );
}