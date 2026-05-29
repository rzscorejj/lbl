import React from 'react';
import { Shield, Sparkles, Smartphone, CheckCircle, ArrowRight, Droplets, Award, FileSpreadsheet, Waves, Activity, Zap } from 'lucide-react';

export default function LandingPage({ onStartDemo }) {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-bg-dark">
      
      {/* Decoração de Fundo com Blur */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-accent-teal/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-16 md:pt-24 pb-20 md:pb-32 px-4 md:px-8 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* Esquerda: Conteúdo de Texto e Vendas */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent-teal/10 border border-primary/20 rounded-full px-4.5 py-2 mb-6 shadow-lg shadow-cyan-950/20">
              <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
              <span className="text-[10px] md:text-xs font-bold text-primary-light uppercase tracking-widest font-title">
                SISTEMA CORPORATIVO PREMIUM
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05] mb-6 font-title">
              Sua piscina em <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-light to-accent-teal">
                tempo real
              </span>
            </h1>
            
            <p className="text-slate-300 text-sm md:text-lg leading-relaxed max-w-xl mb-8">
              A <span className="font-semibold text-white">LBLI Piscinas</span> revoluciona a gestão de manutenção de piscinas para condomínios, clínicas, residências e clubes. Acompanhe parâmetros de pH, cloro e alcalinidade com total transparência, relatórios em PDF e tecnologia avançada de campo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button 
                onClick={onStartDemo}
                className="group px-8 py-4 bg-gradient-to-r from-primary to-primary-hover hover:from-primary hover:to-accent-teal text-white font-bold rounded-2xl shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/25 hover:scale-[1.02] active:scale-100 transition-all duration-300 text-sm flex items-center justify-center gap-2"
              >
                Ver Demonstração Prática
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <a 
                href="https://wa.me/5511999998888?text=Ol%C3%A1%20LBLI!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20manuten%C3%A7%C3%A3o%20de%20piscina." 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-primary/45 text-slate-200 hover:text-white font-semibold rounded-2xl hover:scale-[1.02] active:scale-100 transition-all duration-300 text-sm flex items-center justify-center"
              >
                Falar com Consultor
              </a>
            </div>
            
          </div>

          {/* Direita: Mockup do Dashboard */}
          <div className="lg:col-span-5 relative">
            
            {/* Brilho de Fundo do Mockup */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-primary to-accent-teal opacity-25 blur-xl"></div>
            
            {/* Mockup Container */}
            <div className="relative glass-panel p-6 bg-[#0a1424]/90 border border-primary/20 shadow-2xl">
              
              {/* Header do Mockup */}
              <div className="flex items-center justify-between pb-4 border-b border-primary/10 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-accent-teal">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white leading-none">Cond. Estrela do Mar</h3>
                    <span className="text-[10px] text-slate-400 mt-1 block">Guarujá, SP</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  Liberada
                </span>
              </div>

              {/* Grid de Parâmetros */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-center shadow-inner">
                  <span className="text-[9px] text-slate-400 uppercase font-semibold">pH</span>
                  <span className="text-lg font-bold text-white font-title block mt-1">7.4</span>
                  <span className="inline-block text-[8px] font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/15 mt-1.5">
                    Ideal
                  </span>
                </div>
                
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-center shadow-inner">
                  <span className="text-[9px] text-slate-400 uppercase font-semibold">Cloro</span>
                  <span className="text-lg font-bold text-white font-title block mt-1">2.0 <span className="text-[9px] font-normal text-slate-400">ppm</span></span>
                  <span className="inline-block text-[8px] font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/15 mt-1.5">
                    Ideal
                  </span>
                </div>
                
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-center shadow-inner">
                  <span className="text-[9px] text-slate-400 uppercase font-semibold">Alcal.</span>
                  <span className="text-lg font-bold text-white font-title block mt-1">100 <span className="text-[9px] font-normal text-slate-400">ppm</span></span>
                  <span className="inline-block text-[8px] font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/15 mt-1.5">
                    Ideal
                  </span>
                </div>
                
              </div>

              {/* Informações de Checklist */}
              <div className="flex flex-col gap-2 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] mb-4 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Aspiração de fundo
                  </span>
                  <strong className="text-accent-teal text-[11px] font-bold">✔ Realizado</strong>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Limpeza de skimmer
                  </span>
                  <strong className="text-accent-teal text-[11px] font-bold">✔ Concluído</strong>
                </div>
              </div>

              {/* Próxima Visita */}
              <div className="text-[10px] text-slate-400 text-center border-t border-primary/10 pt-3 flex items-center justify-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Última visita: <strong>Hoje às 14:30</strong> por Técnico Thiago.</span>
              </div>

            </div>
          </div>

        </div>

        {/* Efeito de Ondas Decorativas */}
        <div className="absolute bottom-0 left-0 w-full h-[60px] overflow-hidden pointer-events-none opacity-40">
          <div className="wave-bg"></div>
        </div>
      </section>

      {/* ================= SEÇÃO DE DIFERENCIAIS ================= */}
      <section className="py-20 md:py-28 bg-[#0a1424]/40 border-y border-primary/10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
            <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-light px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
              <Zap className="w-3.5 h-3.5" />
              DIFERENCIAIS LBLI
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-title mb-4">
              Por que a LBLI Piscinas é diferente?
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Desenvolvemos uma estrutura completa para acabar com a desconfiança e a falta de registros sobre o tratamento da sua piscina.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="glass-panel p-8 glass-panel-hover flex flex-col gap-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary/20 to-primary/5 border border-primary/25 flex items-center justify-center text-primary-light shadow-lg">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2.5 font-title">Aplicativo Técnico</h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                  Técnicos registram todas as medições de pH e cloro, marcam produtos aplicados, preenchem o checklist operacional e sobem fotos comparativas antes/depois direto do celular.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-panel p-8 glass-panel-hover flex flex-col gap-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary/20 to-primary/5 border border-primary/25 flex items-center justify-center text-primary-light shadow-lg">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2.5 font-title">Transparência Total</h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                  Moradores e síndicos sabem exatamente se a piscina está Liberada, Interditada ou em Atenção, acompanhando as fotos reais das visitas e a qualidade química em tempo real.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="glass-panel p-8 glass-panel-hover flex flex-col gap-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary/20 to-primary/5 border border-primary/25 flex items-center justify-center text-primary-light shadow-lg">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2.5 font-title">Relatórios e PDFs</h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                  Histórico completo de visitas com gráficos inteligentes de evolução da água e geração instantânea de relatórios no formato PDF para reuniões de condomínio.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= SEÇÃO PÚBLICO ALVO ================= */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-title mb-6 leading-tight">
              Atendemos condomínios, clínicas e residências com excelência.
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8">
              Toda piscina exige cuidados técnicos especializados e controle contínuo. Nosso sistema é personalizado para cada perfil de uso, garantindo a biossegurança e o divertimento de todos.
            </p>
            
            <div className="flex flex-col gap-5 w-full">
              
              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/[0.02] border border-transparent hover:border-primary/10 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-accent-teal shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-white text-sm md:text-base font-title block">Síndicos e Condomínios</strong>
                  <span className="text-xs md:text-sm text-slate-400 mt-1 block">Informação instantânea e confiável para o quadro de avisos digitais dos moradores.</span>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/[0.02] border border-transparent hover:border-primary/10 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-accent-teal shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-white text-sm md:text-base font-title block">Clínicas de Hidroterapia e Fisioterapia</strong>
                  <span className="text-xs md:text-sm text-slate-400 mt-1 block">Rígido controle sanitário e biológico, em conformidade com as legislações vigentes de saúde.</span>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/[0.02] border border-transparent hover:border-primary/10 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-accent-teal shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-white text-sm md:text-base font-title block">Casas e Lazer Privado</strong>
                  <span className="text-xs md:text-sm text-slate-400 mt-1 block">Acompanhamento no celular da execução dos serviços de seu piscineiro contratado.</span>
                </div>
              </div>
              
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-2 bg-gradient-to-tr from-primary to-accent-teal opacity-20 blur-xl"></div>
            <div className="relative glass-panel p-8 bg-[#0a1424]/90 flex flex-col gap-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-light mx-auto mb-1">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-title mb-2">Simule em Tempo Real</h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                  Selecione um dos quatro perfis de teste na tela de login para visualizar a interface exatamente como ela é: do gerenciamento de visitas do técnico até a aprovação de contas do síndico.
                </p>
              </div>
              <button 
                onClick={onStartDemo}
                className="w-full py-4 bg-gradient-to-r from-primary to-primary-hover hover:from-primary hover:to-accent-teal text-white font-bold rounded-2xl shadow-xl shadow-cyan-500/15 hover:scale-[1.02] transition-transform text-sm flex items-center justify-center gap-2"
              >
                Acessar Demonstração Grátis
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-10 bg-black/40 border-t border-primary/10 relative z-10 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <Droplets className="w-5 h-5 text-primary" />
            <span className="font-bold text-white font-title text-sm">LBLI Piscinas</span>
            <span className="text-slate-500">|</span>
            <span>&copy; 2026. Todos os direitos reservados.</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <a href="https://wa.me/5511999998888" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp Comercial</a>
            <span className="text-slate-600">&bull;</span>
            <span className="text-primary-light font-semibold">Contato: comercial@lblpiscinas.com.br</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
