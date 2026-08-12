import React from "react";
import { motion } from "framer-motion";
import { Activity, Users, Truck, ShieldAlert, AlertTriangle } from "lucide-react";

export default function Inicio() {
  // Simulação de alertas ativos da Proteção Civil para Minde
  const alertaAtivo = {
    temAlerta: true,
    tipo: "Meteorologia",
    mensagem: "Aviso Amarelo: Previsão de vento forte e queda abrupta de temperaturas na região da Serra de Aire.",
    grau: "bg-amber-600/10 border-amber-500/30 text-amber-400"
  };

  const riscoIncendio = {
    nivel: "Elevado",
    cor: "text-orange-500",
    bg: "bg-orange-500/10 border-orange-500/20"
  };

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 text-center">
      
      {/* ================= BARRA DE ALERTAS EM TEMPO REAL ================= */}
      {alertaAtivo.temAlerta && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-8 p-4 rounded-xl border flex items-center gap-3 text-left text-sm ${alertaAtivo.grau}`}
        >
          <ShieldAlert className="h-5 w-5 shrink-0 animate-pulse" />
          <span><strong>ALERTA DE PROTEÇÃO CIVIL:</strong> {alertaAtivo.mensagem}</span>
        </motion.div>
      )}

      {/* Título Principal */}
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-extrabold sm:text-6xl">
        Vida por Vida. <br /><span className="text-red-600">Ao Serviço de Minde.</span>
      </motion.h1>
      <p className="mx-auto mt-4 max-w-xl text-slate-400 text-base">
        Associação Humanitária de Bombeiros Voluntários de Minde. Prontos para responder a qualquer emergência, 24 horas por dia.
      </p>

      {/* ================= QUADRO DE RISCO DE INCÊNDIO ================= */}
      <div className="mt-12 max-w-md mx-auto">
        <div className={`p-4 border rounded-2xl flex items-center justify-between ${riscoIncendio.bg}`}>
          <div className="flex items-center gap-3 text-left">
            <AlertTriangle className={`h-6 w-6 ${riscoIncendio.cor}`} />
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Índice de Risco Rural</p>
              <p className="text-sm font-medium text-slate-300">Hoje em Minde e Concelho</p>
            </div>
          </div>
          <span className={`text-lg font-black uppercase ${riscoIncendio.cor}`}>{riscoIncendio.nivel}</span>
        </div>
      </div>

      {/* Grelha de Estatísticas */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          { label: "Ocorrências Este Ano", value: 1240, icon: Activity, color: "text-red-500" },
          { label: "Corpo Ativo", value: 52, icon: Users, color: "text-blue-500" },
          { label: "Viaturas Operacionais", value: 18, icon: Truck, color: "text-amber-500" },
        ].map((stat, i) => (
          <div key={i} className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6 shadow-xl backdrop-blur-sm">
            <stat.icon className={`mx-auto h-7 w-7 ${stat.color} mb-3`} />
            <p className="text-2xl font-black text-white">{stat.value}</p>
            <p className="mt-1 text-xs font-bold text-slate-400 uppercase tracking-wide">{stat.label}</p>
          </div>
        ))}
      </div>
    </main>
  );
}