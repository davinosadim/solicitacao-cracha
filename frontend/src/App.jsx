import Solicitacao from "./components/Solicitacao";
import RhSolicitacoes from "./components/RhSolicitacoes";
import Login from "./components/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_AXIOS_BASE_URL;
console.log(import.meta.env);

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/solicitacao" element={<Solicitacao />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
