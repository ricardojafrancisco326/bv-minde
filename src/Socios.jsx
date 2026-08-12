import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, CreditCard, ArrowRight, MapPin, Calendar, Phone, Heart } from "lucide-react";

export default function Socios() {
  const [formData, setFormData] = useState({
    nome: "", email: "", nif: "", telefone: "", 
    dataNascimento: "", morada: "", localidade: "Minde",
    quotaContribuicao: "12" // Valor padrão sugerido (ex: 12€/ano)
  });
  const [enviado, setEnviado] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-left">
      <div className="bg-slate-950/40 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Apoie os Soldados da Paz</span>
          <h2 className="text-3xl font-black text-white mt-2">Ficha de Inscrição de Sócio</h2>
          <p className="text-slate-400 text-sm mt-2">
            Ao tornar-se associado, ajuda diretamente na compra de equipamentos de proteção individual e na manutenção das nossas ambulâncias.
          </p>
        </div>

        {enviado ? (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-6 rounded-xl text-center font-medium">
            🎉 Proposta de sócio submetida com sucesso! A secretaria dos Bombeiros de Minde irá processar os dados e enviará por e-mail as informações para a emissão do cartão e pagamento da quota inicial. Muito obrigado!
          </motion.div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} className="space-y-6">
            
            {/* Secção: Dados Pessoais */}
            <h3 className="text-sm font-bold text-red-500 uppercase tracking-wider border-b border-slate-800 pb-2 mb-4">1. Dados Pessoais</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Nome Completo</label>
                <input type="text" name="nome" required value={formData.nome} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="Ex: Manuel Antunes" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Data de Nascimento</label>
                <input type="date" name="dataNascimento" required value={formData.dataNascimento} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex flex-col gap-2 sm:col-span-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5" /> NIF</label>
                <input type="text" name="nif" required maxLength={9} value={formData.nif} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="234 567 890" />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> Telemóvel</label>
                <input type="tel" name="telefone" required value={formData.telefone} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="912 345 678" />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> E-mail</label>
                <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="minde@exemplo.pt" />
              </div>
            </div>

            {/* Secção: Residência */}
            <h3 className="text-sm font-bold text-red-500 uppercase tracking-wider border-b border-slate-800 pb-2 mb-4 pt-4">2. Residência</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Morada Completa</label>
                <input type="text" name="morada" required value={formData.morada} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors" placeholder="Rua de Fátima, Nº 10" />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Localidade</label>
                <input type="text" name="localidade" required value={formData.localidade} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors" />
              </div>
            </div>

            {/* Secção: Contribuição */}
            <h3 className="text-sm font-bold text-red-500 uppercase tracking-wider border-b border-slate-800 pb-2 mb-4 pt-4">3. Contribuição Anual</h3>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Heart className="h-3.5 w-3.5" /> Valor da Quota Anual Desejada</label>
              <select name="quotaContribuicao" value={formData.quotaContribuicao} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors">
                <option value="12">12,00 € / ano (Mínimo sugerido de 1€/mês)</option>
                <option value="20">20,00 € / ano</option>
                <option value="50">50,00 € / ano (Sócio Benemérito)</option>
                <option value="100">100,00 € / ano (Grande Patrono)</option>
              </select>
            </div>

            <div className="pt-4">
              <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} type="submit" className="group relative w-full overflow-hidden rounded-xl bg-red-600 border border-red-600 px-6 py-3.5 font-bold text-white shadow-xl cursor-pointer">
                <span className="absolute inset-0 w-0 bg-red-700 transition-all duration-300 ease-out group-hover:w-full" />
                <span className="relative z-10 flex items-center justify-center gap-2">Submeter Proposta de Associado <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </motion.button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}