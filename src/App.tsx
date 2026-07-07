import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/home/Home'
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ListarCategorias from './components/categoria/listarcategorias/ListarCategorias';
import FormCategoria from './components/categoria/formcategoria/FormCategoria';
import DeletarCategoria from './components/categoria/deletarcategoria/DeletarCategoria';

function App() {
  return (
      <>
        <ToastContainer />
        <BrowserRouter>
        <Navbar />
          <div className="min-h-[80vh]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categorias" element={<ListarCategorias />}/>
            <Route path="/categorias/cadastrar" element={<FormCategoria />}/>
            <Route path="/categorias/editar/:id" element={<FormCategoria />}/>
            <Route path="/categorias/deletar/:id" element={<DeletarCategoria />}/>
          </Routes>
          </div>
        <Footer />
        </BrowserRouter>      
      </>
  )
}

export default App;
