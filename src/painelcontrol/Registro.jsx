import { useState } from 'react';
import { LuSave, LuX, LuBookOpen, LuWallet, LuCircleUser, LuBriefcaseBusiness, LuBriefcase } from 'react-icons/lu';

export default function Registro({ onClose }) {
  const [formData, setFormData] = useState({
    nome: '', email: '', telefone: '',
    disciplina: '', qualificacao: '', experiencia: '',
    banco: '', numeroConta: '', salarioBase: '',
  });


    const profileList = [
    {label: 'Staff Photo', type: 'file', placeholder: '', name: 'img'},
    {label: 'First Name', type: 'text', placeholder: 'e.g. Yusuf', name: 'firstName', condition: true},
    {label: 'Middle Name', type: 'text', placeholder: 'e.g. Olamitunji', name: 'middleName', condition: false},
    {label: 'Last Name', type: 'text', placeholder: 'e.g. Yisa', name: 'lastName', condition: true},
    {label: 'Email', type: 'email', placeholder: 'e.g. official.email@ndows.edu', name: 'email', condition: false},
    {label: 'Phone', type: 'tel', placeholder: '+220 648 68 48', name: 'phone', condition: true},
    {label: 'Gender', type: '', placeholder: '', name: 'gender', condition: true},
    {label: 'Date of Birth', type: 'date', placeholder: '', name: 'dob', condition: false},
  ];
    const academicList = [
    {label: 'Assigned Institution', type: 'text', placeholder: '', name: 'school',},
    {label: 'Primary Subject Specialisation', type: 'text', placeholder: 'e.g. Mathematics, Physics', name: 'primaryAssign', condition: true},
    {label: 'Qualifications', type: 'text', placeholder: 'e.g. B.Sc, M.Ed, PGDE', name: 'qualifications', condition: false},
    {label: 'Choosen Password', type: 'text', placeholder: 'e.g. Yisa1201', name: 'password', condition: true},
  ];
  
  return (
    <div className="modal-overlay">
      <div className="modal-content glass-box">
        <header className="modal-header">
          <div className="title-icon">
            <LuCircleUser size={24} color="var(--dark-accent-m)" />
            <h2>Registar Novo Professor</h2>
          </div>
          <button className="close-btn" onClick={onClose}><LuX /></button>
        </header>

        <form className="professor-form">
          <div className="form-section">
            <h3 className="section-title">1. Identificação Geral</h3>
            <div className="grid-inputs">
              {profileList.map((e, i)=> i != 6 ? <input type={e.type} name={e.condition} placeholder={e.label} required={e.condition}/> : <select name={e.name}> <option value=''>Gênero</option><option value='M'>Masculino</option><option value='F'>Feminino</option> </select> )}
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title"><LuBookOpen size={18}/> 2. Qualificações Académicas</h3>
            <div className="grid-inputs">
              <input type="text" placeholder="Grau Académico (Ex: Licenciatura, Mestrado)" />
              <input type="text" placeholder="Área de Especialização" />
              <input type="text" placeholder="Disciplina Principal" />
              <input type="number" placeholder="Anos de Experiência" />
              <select name='designation'> <option>Subject Teacher</option> <option>Head of Department (HOD)</option> <option>Class Teacher</option> <option>Lab Instructor</option> </select>
              <select name='eType' > <option>Full-Time</option> <option>Part-Time / Contract</option> <option>Probation</option> </select>
              <input type="text" name='idNo' readOnly/> <button type='button'>Generate</button>
              <input type="text" placeholder="e.g. Grade 8 / Step 2"  name='gLevel'/> 
              <input type="text" placeholder="Activated"  name='status' readOnly/>
                            {academicList.map((e)=> <input type={e.type} name={e.condition} placeholder={e.label} required={e.condition}/>)}
            </div>
          </div>

          {/* SECÇÃO 3: Financeiro & Pagamento */}
          <div className="form-section">
            <h3 className="section-title"><LuWallet size={18}/> 3. Informações de Pagamento</h3>
            <div className="grid-inputs">
              <select>
                <option value="">Selecionar Banco</option>
                <option value="baobab">Banco Baobab</option>
                <option value="ecobank">Ecobank</option>
                <option value="bdu">BDU</option>
                <option value="orabank">Orabank</option>
              </select>
              <input type="text" placeholder="Número de Conta / IBAN" />
              <input type="text" placeholder="Salário Base Mensal (XOF)" />
              <input type="date" placeholder="Data de Contratação" />
            </div>
          </div>

          <footer className="form-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-save">
              <LuSave /> Finalizar Contratação
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}