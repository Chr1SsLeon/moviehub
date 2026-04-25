import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Top10 from './pages/Top10';
import Recomendador from './pages/Recomendador';
import AdminBackend from './pages/AdminBackend';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-900 text-slate-50">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/top10" element={<Top10 />} />
            <Route path="/recomendador" element={<Recomendador />} />
            <Route path="/backend" element={<AdminBackend />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
