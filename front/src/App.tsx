import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ListarChamados from './components/chamado/ListarChamados';
import CadastrarChamado from './components/chamado/CadastrarChamado';
import ListarNaoResolvidos from './components/chamado/ListarNaoResolvidos';
import ListarResolvidos from './components/chamado/ListarResolvidos';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Lista de Chamados</Link>
            </li>
            <li>
              <Link to="/chamado/cadastrar">Cadastrar Chamado</Link>
            </li>
            <li>
              <Link to="/chamado/naoresolvidos">Não Resolvidos</Link>
            </li>
            <li>
              <Link to="/chamado/resolvidos">Resolvidos</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ListarChamados />} />
          <Route path="/chamado/cadastrar" element={<CadastrarChamado />} />
          <Route path="/chamado/naoresolvidos" element={<ListarNaoResolvidos />} />
          <Route path="/chamado/resolvidos" element={<ListarResolvidos />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;