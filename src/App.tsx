import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inicio from './Telas/Inicio';
import Carrinho from './Telas/Carrinho';
import Check from './Telas/Check';
import Chefe from './Telas/Chefe';
//import Produto from './Telas/Produto';

function App() {
  return (
    <Router>
      <Routes>
        {/* Definindo as rotas das suas páginas */}
        <Route path="/" element={<Inicio />} />
        <Route path="/Carrinho" element={<Carrinho />} />
        <Route path="/Check" element={<Check />} />
        <Route path="/Chefe" element={<Chefe />} />
         
      </Routes>
    </Router>
  );
}

export default App;