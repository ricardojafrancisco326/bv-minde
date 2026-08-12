import React from "react";
import { motion } from "framer-motion";
import { Users, Shield } from "lucide-react";

export default function Bombeiros() {
  // Estrutura hierárquica oficial dos Bombeiros de Minde
  const categoriasCorpoAtivo = [
    {
      titulo: "Quadro de Comando",
      descricao: "Responsáveis pela direção operacional e estratégica do quartel.",
      membros: [
        { posto: "Comandante", nome: "Sérgio Henriques", foto: "Cmdt.jpg" },
        { posto: "2º Comandante", nome: "Rui Gavazzi", foto: "Cmdt2.jpg" },
       
      ]
    },
    {
      titulo: "Quadro de Oficiais",
      descricao: "Oficiais de Bombeiro responsáveis pelo apoio técnico e liderança de setores.",
      membros: [
        { posto: "Oficial de Bombeiro Superior", nome: "Nome do Oficial", foto: "https://wikimedia.org" },
        { posto: "Oficial de Bombeiro de 1ª", nome: "Nome do Oficial", foto: "https://wikimedia.org" }
      ]
    },
    {
      titulo: "Quadro de Chefias",
      descricao: "Graduados encarregues da liderança direta das equipas de socorro nas ocorrências.",
      membros: [
        { posto: "Chefe", nome: "Nome do Chefe", foto: "https://wikimedia.org" },
        { posto: "Subchefe", nome: "Nome do Subchefe", foto: "https://wikimedia.org" }
      ]
    },
    {
      titulo: "Carreira de Bombeiro",
      descricao: "Elementos que constituem a força operacional base nas ambulâncias e veículos de fogo.",
      membros: [
        { posto: "Bombeiro de 1ª Classe", nome: "Nome do Bombeiro", foto: "https://wikimedia.org" },
        { posto: "Bombeiro de 2ª Classe", nome: "Nome do Bombeiro", foto: "https://wikimedia.org" },
        { posto: "Bombeiro de 3ª Classe", nome: "Nome do Bombeiro", foto: "https://wikimedia.org" }
      ]
    },
    {
      titulo: "Escola de Estagiários",
      descricao: "Futuros soldados da paz em fase de instrução e formação técnica.",
      membros: [
        { posto: "Bombeiro Estagiário", nome: "Nome do Estagiário", foto: "https://wikimedia.org" },
        { posto: "Bombeiro Estagiário", nome: "Nome do Estagiário", foto: "https://wikimedia.org" }
      ]
    }
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-left">
      {/* Cabeçalho da Página */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-8">
        <Users className="text-red-600 h-7 w-7" />
        <h2 className="text-3xl font-black text-white">Corpo Ativo</h2>
      </div>
      
      <p className="text-slate-400 max-w-2xl mb-16">
        Conheça a estrutura humana e hierárquica dos homens e mulheres que garantem a segurança e o socorro à população de Minde, organizados pelos respetivos quadros regulamentares nacionais.
      </p>

      {/* Renderização das Categorias Operacionais */}
      <div className="space-y-16">
        {categoriasCorpoAtivo.map((categoria, indexCat) => (
          <div key={indexCat} className="space-y-6">
            
            {/* Título da Categoria Hierárquica */}
            <div className="flex flex-col gap-1 border-l-4 border-red-600 pl-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Shield className="h-4 w-4 text-red-500" />
                {categoria.titulo}
              </h3>
              <p className="text-xs text-slate-400 max-w-2xl">{categoria.descricao}</p>
            </div>

           {/* Grelha de Membros desta Categoria */}
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
  {categoria.membros.map((membro, indexMemb) => (
    <motion.div 
      key={indexMemb}
      whileHover={{ y: -4 }}
      className="group bg-slate-950/40 border border-slate-800/80 hover:border-red-600 rounded-2xl p-5 text-center shadow-md backdrop-blur-sm transition-all duration-300"
    >
      {/* Foto de Perfil com efeito P&B que muda para cores no Hover do Grupo */}
      <img 
        src={membro.foto} 
        alt={membro.nome} 
        className="w-20 h-20 mx-auto rounded-full object-cover border border-slate-800 p-1 mb-3 grayscale contrast-115 transition-all duration-500 group-hover:grayscale-0 group-hover:contrast-100" 
      />
      {/* Posto/Patente */}
      <span className="text-[10px] font-extrabold text-red-500 uppercase tracking-widest bg-red-500/10 px-2.5 py-0.5 rounded-full inline-block">
        {membro.posto}
      </span>
      {/* Nome do Operacional */}
      <h4 className="text-sm font-bold text-white mt-3 truncate">{membro.nome}</h4>
    </motion.div>
  ))}
</div>

          </div>
        ))}
      </div>
    </main>
  );
}