import { Area, AreaChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { LuArrowUp, LuCircleAlert, LuUserCheck, LuUsers, LuWallet } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import './Gdesign.css'

export default function Gnain() {
  const stats = [
    { label: "Total Students", value: "1,240", icon: <LuUsers />, change: "+12%", color: "blue", link: '/gmain/user?tab=alunos' },
    { label: "Active Staff", value: "23", icon: <LuUserCheck />, change: "Steady", color: "green", link: '/gmain/user?tab=professores'},
    { label: "Total Fees Paid", value: "450.2FCFA", icon: <LuWallet />, change: "+5%", color: "orange", link: '/gmain/gfinanceiro' },
    { label: "Awaiting Application", value: "14", icon: <LuCircleAlert />, change: "3 High", color: "red", link: '/gmain/espera'},
  ];

  const trendData = [
    { name: '10*-12* Ano', enrollment: 153, attendance: 150 },
    { name: '7*-9* Ano', enrollment: 120, attendance: 92 },
    { name: 'Escola Básico', enrollment: 123, attendance: 98 },
    { name: 'Jardim Infante', enrollment: 48, attendance: 90 },
    { name: 'Secretaria', enrollment: 23, attendance: 24 },
    { name: 'Português', enrollment: 167, attendance: 94 },
  ];

  const readinessData = [
    { name: 'Completed', value: 65, color: '#00bf20' },
    { name: 'In Progress', value: 25, color: '#ff8c00' },
    { name: 'Pending', value: 10, color: '#64748b' },
  ];

  const notifications = [ 
    { name: "Abdou J.", msg: "Registrered for the Portugues class online", time: "2h ago", status: "high" },
    { name: "Mariama K.", msg: "New password reset", time: "5h ago", status: "low" }
  ];

  const pagamentos = [
    {cat: 'Staff Payroll', amt: '850,000CFA', data: 'Mar 15'},
    {cat: 'Utility Bills', amt: '12,400CFA', data: 'Mar 12'},
    {cat: 'Payroll', amt: '850,000CFA', data: 'Feb 15'}
  ];

  return (
    <div className="m-full">
      <header className="head-cards">
        {stats.map((e, i) => (
          <Link to={e.link}>
            <div key={i} className={`cards ${e.color} glass-box`}>
               <div className={`card-icon ${e.color}`}>{e.icon}</div>
               <div className="card-info">
                 <p>{e.label}</p>
                 <h3>{e.value}</h3>
                 <span className="card-meta">{e.change} <LuArrowUp size={12}/></span>
               </div>
             </div>
          </Link>
        ))}
      </header>

      <section className="charts">
        <div className="area-chart glass-box">
          <div className="chart-header">
            <h3>Enrollment Growth</h3>
            <p>Academic Year 2026</p>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width='100%' height={250}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorEnroll" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--dark-accent-m)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--dark-accent-m)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray='3 3' stroke='#1e293b' vertical={false}/>
                <XAxis dataKey='name' stroke='#64748b' fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis stroke='#64748b' fontSize={12} tickLine={false} axisLine={false}/>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', color: 'white'}} itemStyle={{ color: '#fff' }} />
                <Area type='monotone' dataKey='enrollment'  stroke='var(--dark-accent-m)' fillOpacity={1} fill="url(#colorEnroll)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <Link to='/gmain/academico' className="pie-chart glass-box">
          <div className="chart-header">
            <h3>Teachers Exams Scripts</h3>
          </div>
          <div className="chart-content">
            <ResponsiveContainer  height={250}>
              <PieChart data={readinessData}>
                <Pie innerRadius={60}>
                  {readinessData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType='circle' iconSize={6} layout='vertical' align='right' verticalAlign='middle'/>
              </PieChart>
            </ResponsiveContainer>
          </div>      
        </Link>
      </section>

      <footer className="enquiry-grid">
        <Link to='/gmain/gfinanceiro' className="enquiry glass-box">
          <div className="e-header">
            <h3>Log of Pagamentos</h3>
          </div>
          <table className="mini-table">
            <thead> <tr> <th>Category</th> <th>Amount</th> <th>Date</th> </tr> </thead> 
            <tbody> {pagamentos.map((e)=> <tr> <td>{e.cat}</td> <td>{e.amt}</td> <td>{e.data}</td> </tr>)} </tbody> </table>
        </Link>

        <Link to='/gmain/notificacao' className="enquiry glass-box">
          <div className="e-header">
            <h3>Notifications</h3>
            <button className="view-all-btn">Clear All</button>
          </div>
          <div className="notification-list">
            {notifications.map((c, i) => (
              <div key={i} className="notification-item">
                <div className={`status-indicator ${c.status}`}></div>
                <div className="c-body">
                  <strong>{c.name}</strong>
                  <p>{c.msg}</p>
                </div>
                <span className="c-time">{c.time}</span>
              </div>
            ))}
          </div>
        </Link>
      </footer>
    </div>
  );
}





