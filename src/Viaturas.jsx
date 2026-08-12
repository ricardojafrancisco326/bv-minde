import React from "react";
import { motion } from "framer-motion";
import { Truck } from "lucide-react";

export default function Viaturas() {
  const frota = [
    { tipo: "ABSC", nome: "Ambulância de Socorro", desc: "Pronta para emergências médicas pré-hospitalares.", img: "absc.jpg" },
    { tipo: "VFCI", nome: "Combate a Incêndios Florestais", desc: "Veículo todo-o-terreno para fogos rurais.", img: "vfci.jpg" },
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-left">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-8">
        <Truck className="text-red-600 h-7 w-7" />
        <h2 className="text-3xl font-black text-white">Nossa Frota</h2>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {frota.map((veiculo, index) => (
          <div key={index} className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col">
            <motion.img 
              whileHover={{ scale: 1.02 }}
              src={veiculo.img} 
              alt={veiculo.nome} 
              className="h-56 w-full object-cover grayscale transition-all duration-300 hover:grayscale-0"
            />
            <div className="p-6">
              <span className="text-xs font-bold text-red-500 tracking-wider uppercase">{veiculo.tipo}</span>
              <h3 className="text-xl font-bold text-white mt-1">{veiculo.nome}</h3>
              <p className="text-slate-400 text-sm mt-2">{veiculo.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}