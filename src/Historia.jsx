import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Calendar, Users, Truck } from "lucide-react";

export default function Historia() {
  // Animação suave para carregar os blocos de conteúdo
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-left">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* CARD PRINCIPAL - INTRODUÇÃO */}
        <motion.div variants={itemVariants} className="bg-slate-950/40 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-6">
            <ShieldAlert className="text-red-600 h-8 w-8 shrink-0" />
            <h2 className="text-3xl font-black text-white">Nossa História</h2>
          </div>
          
          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p>
              A história do socorro organizado na vila de Minde começou a desenhar-se no final da década de 1950. Ao longo dos anos, a dedicação e o altruísmo da nossa comunidade transformaram uma pequena brigada local numa das instituições de utilidade pública mais importantes da região.
            </p>
            <p>
              Fundada sob o lema "Vida por Vida", a corporação nasceu da necessidade mútua de proteger bens, as nossas florestas e, acima de tudo, as vidas humanas. Hoje, a Associação Humanitária dos Bombeiros Voluntários de Minde é o pilar de segurança e socorro da nossa querida vila e das populações vizinhas.
            </p>
            <p>
              Com instalações modernas e equipamentos adaptados às exigências atuais, mantemos viva a chama do voluntariado, honrando o passado e preparando com rigor as novas gerações de operacionais.
            </p>
          </div>
        </motion.div>

        {/* CARD CRONOLOGIA - LINHA DO TEMPO */}
        <motion.div variants={itemVariants} className="bg-slate-950/40 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-6">
            <Calendar className="text-red-600 h-8 w-8 shrink-0" />
            <h3 className="text-2xl font-black text-white">Cronologia e Factos Marcantes</h3>
          </div>

          <div className="space-y-8 text-slate-300 text-sm sm:text-base">
            <div>
              <h4 className="text-red-500 font-bold mb-2 uppercase tracking-wider text-xs">A Fase da Brigada Local (Pré-Fundação)</h4>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li><strong className="text-white">1959:</strong> Criada a primeira brigada de incêndios e salvamento em Minde com 10 pioneiros, um carro de pronto-socorro e uma maca automóvel, dependente dos Bombeiros Municipais de Alcanena.</li>
              </ul>
            </div>

            <div>
              <h4 className="text-red-500 font-bold mb-2 uppercase tracking-wider text-xs">Fundação e Autonomia</h4>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li><strong className="text-white">20 de Abril de 1973:</strong> Assinatura do documento que inicia o processo legal de desvinculação administrativa e conquista da autonomia operacional.</li>
                <li><strong className="text-white">14 de Junho de 1973:</strong> Fundação Oficial. O Governador Civil de Santarém outorga o alvará legal. Nasce a Associação Humanitária dos Bombeiros Voluntários de Minde.</li>
                <li><strong className="text-white">1973:</strong> Instalação do primeiro quartel provisório nas antigas instalações da Fábrica dos Pires, em frente ao Salão Paroquial.</li>
                <li><strong className="text-white">1978:</strong> Mudança definitiva para as instalações próprias localizadas no Largo dos Bombeiros.</li>
              </ul>
            </div>

            <div>
              <h4 className="text-red-500 font-bold mb-2 uppercase tracking-wider text-xs">Modernização e Reconhecimento</h4>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li><strong className="text-white">Fevereiro de 2016:</strong> Revisão dos estatutos sociais, modernizando a instituição e reforçando o seu estatuto jurídico de Pessoa Coletiva de Utilidade Pública.</li>
                <li><strong className="text-white">Maio de 2017:</strong> O quartel converte-se num ponto estratégico de apoio aos Caminhos de Fátima, acolhendo e apoiando mais de 1.500 peregrinos numa única semana.</li>
                <li><strong className="text-white">21 de Junho de 2022:</strong> A direção, liderada por António Fresco, assume funções num mandato de transição essencial para assegurar a estabilidade administrativa.</li>
                <li><strong className="text-white">14 de Junho de 2023:</strong> Comemoração do Cinquentenário (50 Anos) da corporação com desfiles comemorativos, bênção de viaturas e homenagens à comunidade.</li>
                <li><strong className="text-white">19 de Junho de 2023:</strong> O Governo de Portugal publica o Despacho n.º 6568/2023, concedendo à associação a Medalha de Mérito de Proteção e Socorro (grau prata e distintivo azul).</li>
                <li><strong className="text-white">16 de Março de 2024:</strong> Lançamento do projeto comunitário "Quartel Aberto", inserido no Mês da Proteção Civil.</li>
                <li><strong className="text-white">Julho de 2026:</strong> Integração formal de 6 novos bombeiros de 3.ª classe no quadro ativo após rigorosa formação certificada.</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* CARD COMANDO E RECURSOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* GALERIA DE COMANDANTES */}
          <motion.div variants={itemVariants} className="bg-slate-950/40 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-4">
              <Users className="text-red-600 h-6 w-6 shrink-0" />
              <h3 className="text-xl font-black text-white">Comando Histórico</h3>
            </div>
            <ul className="space-y-3 text-slate-300 text-sm">
              <li><strong className="text-white">Joaquim Ramos Vieira:</strong> 1.º Comandante histórico (1973).</li>
              <li><strong className="text-white">João da Silva Nazário:</strong> Estruturação inicial do corpo ativo.</li>
              <li><strong className="text-white">Mário Branco Madeira:</strong> Liderança na fase de consolidação dos anos 70.</li>
              <li><strong className="text-white">Lenine da Silva Matafome:</strong> Organização interna do quartel.</li>
              <li><strong className="text-white">Luís Pires:</strong> Comandante na viragem do milénio (até 2006).</li>
              <li><strong className="text-white">Sérgio Henriques:</strong> Comandante agraciado com Louvor da ANEPC em 2021 pela liderança de excelência.</li>
            </ul>
            <div className="border-t border-slate-800/60 mt-4 pt-3 text-xs text-slate-400">
              <strong className="text-slate-300">Chefias Fundadoras:</strong> Chefe António Duarte Coelho e Subchefe Caetano Almeida e Silva.
            </div>
          </motion.div>

          {/* RECURSOS E FROTA */}
          <motion.div variants={itemVariants} className="bg-slate-950/40 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-4">
              <Truck className="text-red-600 h-6 w-6 shrink-0" />
              <h3 className="text-xl font-black text-white">Recursos & Frota</h3>
            </div>
            <p className="text-slate-300 text-xs mb-4 leading-relaxed">
              Dada a localização junto ao <span className="text-white font-medium">Parque Natural das Serras de Aire e Candeeiros</span>, a frota está altamente especializada para missões de montanha, incêndios e socorro urbano.
            </p>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li><strong className="text-white">ABSC:</strong> Ambulâncias de Socorro integradas no SIEM / INEM.</li>
              <li><strong className="text-white">VFCI:</strong> Veículos Florestais 4x4 para acessos difíceis à serra.</li>
              <li><strong className="text-white">VUCI:</strong> Veículos Urbanos para fogos estruturais e industriais.</li>
              <li><strong className="text-white">VCOT:</strong> Veículos ligeiros de Comando Operacional Tático.</li>
              <li><strong className="text-white">Memória:</strong> Preservação da histórica ambulância AM-1 VW.</li>
            </ul>
          </motion.div>
        </div>

      </motion.div>
    </main>
  );
}