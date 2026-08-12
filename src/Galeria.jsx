import React from "react";
import { motion } from "framer-motion";

export default function Galeria() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-left">
      <h2 className="text-3xl font-black mb-8 border-b border-slate-800 pb-4">Galeria Operacional</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="group relative overflow-hidden rounded-2xl bg-slate-950 shadow-xl">
          <motion.img whileHover={{ scale: 1.04 }} src="Exercicio_resgate.jpg" className="h-72 w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
          <div className="absolute bottom-0 p-6"><h3 className="text-xl font-bold text-white">Treino de Desencarceramento</h3></div>
        </div>
      </div>
    </main>
  );
}