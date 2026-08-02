import { useEffect, useState } from 'react';
import { LuSearch, LuUserPlus, LuEllipsis, LuCircleCheck, LuCircleX, LuFilter } from 'react-icons/lu';
import Registro from './Registro';
import { useLocation } from 'react-router-dom';

export default function Users() {
  const localização = useLocation();
  function buscarDados (){
    const params = new URLSearchParams(localização.search);
    return params.get('tab') || 'alunos'
  }
  const [tab, setTab] = useState(buscarDados);
  const [search, setSearch] = useState('');
  const [registro, mudarRegistro] = useState(false);

  useEffect(()=>{
    setTab(buscarDados);
  }, [])
  const studentData = [
    { id: '26DS1001', name: 'Ahmodu Raquel', email: 'raquel@email.com', level: 'Decimo Segundo', status: 'ativo' },
    { id: '26NB2056', name: 'Baldeh Domingas', email: 'baldeh-domin@email.com', level: 'Básico', status: 'inativo' },
    { id: '26DP3042', name: 'Alimah Binta Awa', email: 'awa4u@email.com', level: 'Decimo Primério', status: 'ativo' },
    { id: '26PN2025', name: 'Yusuf O. Yisa', email: 'souetc@email.com', level: 'Primério Nivel', status: 'inativo' },
  ];
  const profData = [
     { id: 'ST001', name: 'Mamadu Baldé', email: 'mamadu@email.com', level: 'Primário', status: 'ativo' },
    { id: 'PR022', name: 'Dra. Alice Silva', email: 'alice@email.com', level: 'Matemática', status: 'inativo' },
  ]

  const checkData = tab == 'alunos' ? studentData : profData;

  return (
    <div className="users-page">
      <header className="users-header">
        <div className="header-text">
          <h2>Gestão de Utilizadores</h2>
          <p>Controle o acesso e informações de todos os membros da escola.</p>
        </div>
        <button onClick={()=> mudarRegistro(true)} className="add-user-btn"> <LuUserPlus /> Novo Registo </button>
      </header>

      <div className="users-actions glass-box">
        <div className="tabs">
          <button className={tab === 'alunos' ? 'active' : ''} onClick={() => setTab('alunos')}>Alunos</button>
          <button className={tab === 'professores' ? 'active' : ''} onClick={() => setTab('professores')}>Professores</button>
        </div>

        <div className="filters">
          <div className="search-bar">
            <LuSearch /> <input type="text" placeholder={`Procurar ${tab}...`} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <button  className="filter-btn"><LuFilter /> Filtros</button>
        </div>
      </div>


      <div className="table-container glass-box">
        <div className="guadar">
            <table className="users-table">
            <thead> <tr> <th>ID</th> <th>Nome Completo</th> <th>Email</th> <th>{tab === 'alunos' ? 'Nível' : 'Disciplina'}</th> <th>Status</th> <th>Ações</th> </tr> </thead>
            <tbody> {checkData.map((user, i) => (
                      <tr key={i}> <td><span className="user-id">#{user.id}</span></td> <td><strong>{user.name}</strong></td> <td>{user.email}</td> <td>{user.level}</td>
                        <td>
                          <span className={`status-pill ${user.status}`}>
                            {user.status === 'ativo' ? <LuCircleCheck /> : <LuCircleX />}
                            {user.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button className="edit-btn" title="Editar"><LuEllipsis /></button>
                            <button 
                              className={`toggle-btn ${user.status === 'ativo' ? 'to-disable' : 'to-enable'}`}
                            >
                              {user.status === 'ativo' ? 'Desativar' : 'Ativar'}
                            </button>
                          </div>
                        </td>
                      </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {registro && <Registro onClose={()=> mudarRegistro(false)}/>}
    </div>
  );
}