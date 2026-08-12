import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ShieldAlert } from "lucide-react";

export default function Contactos() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-left">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-8">
        <ShieldAlert className="text-red-600 h-7 w-7" />
        <h2 className="text-3xl font-black text-white">Contactos Institucionais</h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Cartão de Contactos Telefónicos e E-mails */}
        <div className="space-y-6 bg-slate-950/40 border border-slate-800 p-8 rounded-2xl shadow-xl">
          <h3 className="text-xl font-bold text-white">Linhas de Atendimento</h3>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-red-600/10 rounded-xl text-red-500"><Phone className="h-6 w-6" /></div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Secretaria / Geral</p>
              <p className="text-lg font-bold text-white mt-0.5">249 849 112</p>
              <p className="text-xs text-slate-400 mt-0.5">(Chamada para a rede fixa nacional)</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-600/10 rounded-xl text-blue-500"><Mail className="h-6 w-6" /></div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">E-mail Administrativo</p>
              <p className="text-lg font-bold text-white mt-0.5 hover:text-red-500 transition-colors cursor-pointer">geral@bombeirosdeminde.pt</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-600/10 rounded-xl text-amber-500"><Clock className="h-6 w-6" /></div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Horário da Secretaria</p>
              <p className="text-base font-bold text-white mt-0.5">Dias Úteis: 09:00h às 13:00h — 14:00h às 18:00h</p>
            </div>
          </div>
        </div>

        {/* Cartão da Localização Física */}
        <div className="space-y-6 bg-slate-950/40 border border-slate-800 p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Sede Social e Quartel</h3>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-green-600/10 rounded-xl text-green-500"><MapPin className="h-6 w-6" /></div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Morada</p>
                <p className="text-base font-bold text-white mt-0.5">Avenida dos Bombeiros Voluntários</p>
                <p className="text-sm text-slate-400">2425-000 Minde, Portugal</p>
              </div>
            </div>
          </div>

          {/* Aviso Operacional permanente */}
          <div className="p-4 bg-red-950/20 border border-red-900/30 text-red-400 rounded-xl text-xs leading-relaxed">
            ⚠️ <strong>Nota Operacional:</strong> Para pedidos de socorro, transporte urgente de doentes ou incêndios, utilize sempre a linha direta de emergência <strong>112</strong>. Os números administrativos não devem ser usados para emergências em curso.
          </div>
        </div>
      </div>
    </main>
  );
}