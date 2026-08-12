import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ShieldAlert } from "lucide-react";

import Inicio from "./Inicio";
import Galeria from "./Galeria";
import Socios from "./Socios";
import Historia from "./Historia";
import Bombeiros from "./Bombeiros";
import Viaturas from "./Viaturas";
import Contactos from "./Contactos";
import InfantesCadetes from "./InfantesCadetes";
import Servicos from "./Servicos"; // <--- Novo Import

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + 2;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 p-6">
      <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-red-600 shadow-lg">
        <ShieldAlert className="h-12 w-12 text-white" />
      </motion.div>
      <h2 className="text-xl font-bold tracking-widest text-white uppercase">Bombeiros de Minde</h2>
      <div className="mt-8 h-1.5 w-64 overflow-hidden rounded-full bg-slate-800">
        <motion.div className="h-full bg-red-600" animate={{ width: `${progress}%` }} />
      </div>
      <span className="mt-2 font-mono text-sm text-red-500">{progress}%</span>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-slate-900 text-white selection:bg-red-600">
          
          <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-6 py-3 backdrop-blur-md">
            <Link to="/" className="flex items-center gap-3 cursor-pointer">
              <img 
                src="/logo.jpg" 
                alt="Emblema" 
                className="h-12 w-auto object-contain rounded-md"
                onError={(e) => { e.target.style.display = 'none'; document.getElementById('fb').style.display = 'block'; }}
              />
              <div id="fb" style={{ display: 'none' }}><ShieldAlert className="text-red-600 h-6 w-6" /></div>
              <div className="flex flex-col text-left">
                <span className="text-base font-black tracking-wider text-white uppercase leading-none">Bombeiros</span>
                <span className="text-xs font-bold text-red-500 uppercase tracking-widest mt-0.5">Voluntários de Minde</span>
              </div>
            </Link>

            <nav className="hidden xl:flex items-center gap-5 text-xs font-semibold text-slate-300">
              <Link to="/" className="hover:text-red-500 transition-colors">Início</Link>
              <Link to="/historia" className="hover:text-red-500 transition-colors">História</Link>
              <Link to="/bombeiros" className="hover:text-red-500 transition-colors">Corpo Ativo</Link>
              <Link to="/infantes-cadetes" className="hover:text-red-500 transition-colors">Infantes/Cadetes</Link>
              <Link to="/viaturas" className="hover:text-red-500 transition-colors">Viaturas</Link>
              <Link to="/servicos" className="hover:text-red-500 transition-colors">Serviços</Link> {/* <--- Novo Link */}
              <Link to="/galeria" className="hover:text-red-500 transition-colors">Galeria</Link>
              <Link to="/socios" className="hover:text-red-500 transition-colors">Quero Ser Sócio</Link>
              <Link to="/contactos" className="hover:text-red-500 transition-colors">Contactos</Link>
            </nav>
            
            <div className="relative inline-block">
              <span className="absolute inset-0 inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75"></span>
              <a href="tel:112" className="relative inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg">
                <Phone className="h-4 w-4 animate-bounce" /> EMERGÊNCIA: 112
              </a>
            </div>
          </header>

          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/historia" element={<Historia />} />
            <Route path="/bombeiros" element={<Bombeiros />} />
            <Route path="/infantes-cadetes" element={<InfantesCadetes />} />
            <Route path="/viaturas" element={<Viaturas />} />
            <Route path="/servicos" element={<Servicos />} /> {/* <--- Nova Rota */}
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/socios" element={<Socios />} />
            <Route path="/contactos" element={<Contactos />} />
          </Routes>

        </div>
      )}
    </Router>
  );
}