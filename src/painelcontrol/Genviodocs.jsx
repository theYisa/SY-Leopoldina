import { useState } from 'react';
import { LuFileUp, LuFileText, LuCircleCheck, LuClock, LuDownload, LuSearch, LuFolderOpen, LuTrash2 } from 'react-icons/lu';

export default function Genviodocs() {
  const [dragActive, setDragActive] = useState(false);

  // Mock de documentos enviados para o sistema
  const documentos = [
    { id: 1, nome: "BI_Professor_Mamadú.pdf", tipo: "Identificação", enviadoPor: "Admin Central", data: "18 Abr", status: "validado" },
    { id: 2, nome: "Certificado_Licenciatura_Alice.pdf", tipo: "Qualificação", enviadoPor: "Prof. Alice", data: "17 Abr", status: "pendente" },
    { id: 3, nome: "Relatorio_Financeiro_Março.xlsx", tipo: "Relatório", enviadoPor: "Contabilidade", data: "15 Abr", status: "validado" },
  ];

  return (
    <div className="docs-page">
      <div className="guaiair">
        <header className="docs-header">
        <div className="header-info">
          <h2>Centro de Documentação</h2>
          <p>Faça a gestão e validação de ficheiros enviados para o sistema Adorss.</p>
        </div>
      </header>

      <section className="upload-section glass-box">
        <div className={`upload-zone ${dragActive ? 'active' : ''}`}>
          <LuFileUp size={40} className="upload-icon" />
          <h3>Arraste ficheiros aqui ou <span>clique para explorar</span></h3>
          <p>Suporta PDF, PNG, JPG e Excel (Máx. 10MB)</p>
          <input type="file" multiple className="file-input-hidden" />
        </div>
      </section>

      <section className="docs-content glass-box">
        <div className="section-header">
          <div className="title-with-badge">
            <h3>Ficheiros Recebidos</h3>
            <span className="count-badge">{documentos.length}</span>
          </div>
          <div className="search-docs">
            <LuSearch size={16} />
            <input type="text" placeholder="Procurar documento..." />
          </div>
        </div>

        <div className="docs-grid-header">
          <span>Nome do Arquivo</span>
          <span>Categoria</span>
          <span>Enviado por</span>
          <span>Data</span>
          <span>Status</span>
          <span>Ações</span>
        </div>

        <div className="docs-list">
          {documentos.map((doc) => (
            <div key={doc.id} className="doc-row">
              <div className="doc-name">
                <LuFileText className="file-icon" />
                <span>{doc.nome}</span>
              </div>
              <div className="doc-type">{doc.tipo}</div>
              <div className="doc-sender">{doc.enviadoPor}</div>
              <div className="doc-date">{doc.data}</div>
              <div className="doc-status">
                <span className={`status-tag-doc ${doc.status}`}>
                  {doc.status === 'validado' ? <LuCircleCheck size={12}/> : <LuClock size={12}/>}
                  {doc.status}
                </span>
              </div>
              <div className="doc-actions">
                <button title="Download" className="btn-doc download"><LuDownload /></button>
                <button title="Excluir" className="btn-doc delete"><LuTrash2 /></button>
              </div>
            </div>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}