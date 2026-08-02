import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Rodaatopo from "./fimfrente/Rodaatopo";
import Sobre from "./fimfrente/Sobre";
import CNivel from "./components/CNivel";
import Inscricao from './fimfrente/Inscrição';
import MuralNoticias from "./fimfrente/Mural";
import Glogin from "./Glogin";
import Gdash from "./painelcontrol/Gdash";
import Gmain from "./painelcontrol/Gmain";
import Login from "./Login";
import Users from "./painelcontrol/Gutiliza";
import Gacademico from "./painelcontrol/Gacademico";
import Gfinance from "./painelcontrol/Gfinance";
import Genviodocs from "./painelcontrol/Genviodocs";
import Gconfigurar from "./painelcontrol/Gconfigurar";
import Candespera from "./painelcontrol/Candespera";
import Notifica from "./painelcontrol/Notica";
import Prof1 from "./painelprof/Prof1";
import Prof2 from "./painelprof/Prof2";
import Prof3 from "./painelprof/Prof3";
import Profdash from "./painelprof/Profdash";
import Prof4 from "./painelprof/Prof4";
import Aludash from "./painelaluno/Aludash";
import Alu1 from "./painelaluno/Alu1";
import Alu2 from "./painelaluno/Alu2";
import Alu3 from "./painelaluno/Alu3";
import Alu4 from "./painelaluno/Alu4";


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Rodaatopo />

    <Routes>
      <Route path="/" element={<App/>}/>
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/nivel" element={<CNivel />} />
      <Route path="/inscricao" element={<Inscricao />} />
      <Route path="/mural" element={<MuralNoticias />} />
      <Route path="/glogin" element={<Glogin/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/gmain" element={<Gdash />}>
        <Route index element={<Gmain />}/>
        <Route path="/gmain/user" element={<Users />}/>
        <Route path="/gmain/academico" element={<Gacademico />}/>
        <Route path="/gmain/gfinanceiro" element={<Gfinance />} />
        <Route path="/gmain/genviar" element={<Genviodocs />} />
        <Route path="/gmain/espera" element={<Candespera />} />
        <Route path="/gmain/configurar" element={<Gconfigurar />} />
        <Route path="/gmain/notificacao" element={<Notifica />}/>
      </Route>
      <Route path="/pdash" element={<Profdash />}>
        <Route index element={<Prof1/>}/>
        <Route path="/pdash/prof2" element={<Prof2/>}/>
        <Route path="/pdash/prof3" element={<Prof3 />} />
        <Route path="/pdash/config" element={<Prof4 />} />
      </Route>
      <Route path="/adash" element={<Aludash />}>
        <Route index element={<Alu1 />}/>
        <Route path="/adash/boletim" element={<Alu2 />}/>
        <Route path="/adash/financa" element={<Alu3 />}/>
        <Route path="/adash/biblioteca" element={<Alu4 />}/>
      </Route>

    </Routes>
  </BrowserRouter>
)

