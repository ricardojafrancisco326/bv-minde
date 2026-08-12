import React from "react";
import { motion } from "framer-motion";
import { HeartHandshake, ShieldCheck, FlameKindling, Ambulance } from "lucide-react";

export default function Servicos() {
  const listaServicos = [
    { title: "Socorro e Emergência", desc: "Apoio imediato a acidentes rodoviários, emergências médicas pré-hospitalares e salvamento de pessoas.", icon: Ambulance, color: "text-red-500 bg-red-500/10" },
    { title: "Combate a Incêndios", desc: "Intervenção rápida em fogos florestais, urbanos, industriais e agrícolas na nossa área de atuação.", icon: FlameKindling, color: "text-orange-500 bg-orange-500/10" },
    { title: "Transporte de Doentes", desc: "Deslocação não urgente de doentes para consultas, exames hospitalares, tratamentos ou fisioterapia.", icon: HeartHandshake, color: "text-blue-500 bg-blue-500/10" },
    { title: "Prevenção e Apoio", desc: "Disponibilização de equipas operacionais e ambulâncias para prevenção de eventos desportivos e culturais.", icon: ShieldCheck, color: "text-emerald-500 bg-emerald-500/10" }
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-left">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-8">
        <HeartHandshake className="text-red-600 h-7 w-7" />
        <h2 className="text-3xl font-black text-white">Serviços à Comunidade</h2>
      </div>

      <p className="text-slate-400 max-w-2xl mb-12">
        A nossa missão vai muito além do combate aos fogos. Prestamos assistência contínua à população de Minde através de diversas valências diárias.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {listaServicos.map((servico, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -4 }}
            className="bg-slate-950/40 border border-slate-800 p-6 rounded-2xl flex items-start gap-4 shadow-lg"
          >
            <div className={`p-3 rounded-xl shrink-0 ${servico.color}`}>
              <servico.icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">{servico.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{servico.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}