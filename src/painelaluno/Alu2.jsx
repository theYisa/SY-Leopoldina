import { useState } from "react";
import { LuFileDown, LuInfo, LuCircleCheck, LuCircleAlert, LuTrendingUp } from "react-icons/lu";

export default function Alu2() {
  const anosAcademicos = [];
  for (let i = 2026; i >= 2006; i--) {
    anosAcademicos.push(`${i} / ${i + 1}`);
  }
  const [selected, setSelected] = useState(false);

  return (
    <section className="results-section fade-in">
      <div className="selection-card">
        <div className="card-header-minimal">
          <LuTrendingUp className="icon-blue" />
          <h3>Consultar Rendimento Escolar</h3>
        </div>
        <div className="filter-row">
          <div className="input-group">
            <label>Ano Letivo</label>
            <select>{anosAcademicos.map((e)=> <option>{e}</option>)}</select>
          </div>
          <div className="input-group">
            <label>Período</label>
            <select><option>1º Semestre</option><option>2º Semestre</option></select>
          </div>
          <button onClick={() => setSelected(true)} className="btn-primary-v2">Visualizar Notas</button>
        </div>
      </div>

      {selected && (
        <div className="boletim-container-v2 slide-up">
          <div className="boletim-header-v2">
            <div>
              <span className="institution-name">Escola Evangelica Irmã Leopoldina</span>
              <h2>BOLETIM DE AVALIAÇÃO</h2>
            </div>
            <div className="rank-badge-v2">
              <label>Posição na Turma</label>
              <strong>3º Lugar</strong>
            </div>
          </div>

          <div className="table-official-wrapper">
            <table className="results-table-v2">
              <thead>
                <tr>
                  <th>Disciplina</th>
                  <th>Testes (T1/T2)</th>
                  <th>TPC</th>
                  <th>Faltas</th>
                  <th>Média</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="subject-name">Matemática</td>
                  <td><div className="grade-pill">18</div> <div className="grade-pill">19</div></td>
                  <td>20</td>
                  <td className="absent-count">0</td>
                  <td className="final-grade green">19.0</td>
                  <td><span className="badge-status success"><LuCircleCheck/> Aprovado</span></td>
                </tr>
                <tr>
                  <td className="subject-name">Língua Portuguesa</td>
                  <td><div className="grade-pill">15</div> <div className="grade-pill">16</div></td>
                  <td>14</td>
                  <td className="absent-count">2</td>
                  <td className="final-grade blue">15.0</td>
                  <td><span className="badge-status success"><LuCircleCheck/> Aprovado</span></td>
                </tr>
                <tr>
                  <td className="subject-name">Física</td>
                  <td><div className="grade-pill">09</div> <div className="grade-pill">10</div></td>
                  <td>08</td>
                  <td className="absent-count">1</td>
                  <td className="final-grade red">09.0</td>
                  <td><span className="badge-status danger"><LuCircleAlert/> Reprovado</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="boletim-summary-grid">
            <div className="summary-item">
              <label>Média Global</label>
              <span className="value">14.3</span>
              <div className="progress-bar"><div className="fill" style={{width: '71%'}}></div></div>
            </div>
            <div className="summary-item">
              <label>Assiduidade</label>
              <span className="value">96%</span>
              <p>3 faltas totais</p>
            </div>
            <div className="summary-item">
              <label>Comportamento</label>
              <span className="value primary">Exemplar</span>
              <p>Nota: A</p>
            </div>
          </div>

          <button className="btn-pdf-v2">
            <LuFileDown /> Exportar Boletim em PDF
          </button>
        </div>
      )}
      
    </section>
  );
}