import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Heart, Award, Sparkles } from "lucide-react";

export default function InfantesCadetes() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 text-left">
      {/* Cabeçalho da Página */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-8">
        <Sparkles className="text-amber-500 h-7 w-7" />
        <h2 className="text-3xl font-black text-white">Escola de Infantes e Cadetes</h2>
      </div>

      <p className="text-slate-400 max-w-3xl mb-12 text-base leading-relaxed">
        A nossa escola forma jovens cidadãos com base nos valores do altruísmo, solidariedade e espírito de equipa. Aqui preparamos o futuro da nossa corporação de Minde.
      </p>

      {/* Alerta de Privacidade Ativo */}
      <div className="mb-12 p-4 bg-blue-950/30 border border-blue-900/40 text-blue-400 rounded-xl text-xs flex items-center gap-3">
        <ShieldCheck className="h-5 w-5 shrink-0" />
        <span>
          <strong>Compromisso de Privacidade:</strong> Em conformidade com o RGPD e para proteção dos menores, não publicamos imagens dos rostos nem dados pessoais dos nossos infantes e cadetes.
        </span>
      </div>

      {/* Grelha de Divisão de Idades */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Infantes */}
        <div className="bg-slate-950/40 border border-slate-800 p-8 rounded-2xl shadow-lg">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">6 aos 13 anos</span>
          <h3 className="text-2xl font-black text-white mt-3">Infantes</h3>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
            Foco em atividades lúdico-pedagógicas, primeiros socorros básicos, prevenção rodoviária e cidadania através de jogos e trabalho de equipa.
          </p>
        </div>

        {/* Cadetes */}
        <div className="bg-slate-950/40 border border-slate-800 p-8 rounded-2xl shadow-lg">
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded-full">14 aos 16 anos</span>
          <h3 className="text-2xl font-black text-white mt-3">Cadetes</h3>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
            Introdução à instrução técnica de bombeiro, ordem unida, conhecimento de equipamentos e preparação física elementar para a futura Escola de Estagiários.
          </p>
        </div>
      </div>

      {/* Galeria Segura (Utiliza imagens abstratas/silhuetas) */}
      <h3 className="text-xl font-bold text-white mb-6">Atividades da Escola</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { title: "Instrução de Primeiros Socorros", desc: "Aprendizagem prática de suporte básico de vida.", icon: Heart, color: "text-red-500 bg-red-500/10" },
          { title: "Formação de Prevenção", desc: "Sessões sobre como agir em caso de incêndio em casa.", icon: ShieldCheck, color: "text-blue-500 bg-blue-500/10" },
          { title: "Jogos de Coesão de Equipa", desc: "Atividades dinâmicas ao ar livre no concelho.", icon: Award, color: "text-amber-500 bg-amber-500/10" }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -4 }}
            className="bg-slate-900 border border-slate-800/60 p-6 rounded-xl text-center shadow-md"
          >
            <div className={`p-4 rounded-full w-fit mx-auto mb-4 ${item.color}`}>
              <item.icon className="h-6 w-6" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">{item.title}</h4>
            <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </main>
  );
}