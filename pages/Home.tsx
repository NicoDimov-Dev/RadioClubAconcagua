
import React from 'react';
import { Link } from 'react-router-dom';
import { MOUNTAIN_HERO, LOGO_MAIN } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <header className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-10 dark:opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-accent text-sm font-bold tracking-wider uppercase mb-4">
                  Mendoza, Argentina
                </span>
                <h1 className="text-5xl lg:text-8xl font-display font-bold leading-tight">
                  Radio Club <br />
                  <span className="text-primary">Aconcagua</span>
                </h1>
                <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Fomentando la radioafición desde el corazón de Las Heras. Un punto de encuentro para entusiastas de las comunicaciones y la tecnología.
                </p>
              </div>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link to="/calendar" className="px-8 py-4 bg-primary text-white font-bold rounded-full shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all">
                  Unirse al Club
                </Link>
                <Link to="/activities" className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2">
                  Ver Frecuencias <span className="material-icons-round">sensors</span>
                </Link>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-6 text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="material-icons-round text-primary">location_on</span>
                  <span className="text-sm font-medium">Las Heras, Mendoza</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-icons-round text-primary">radio</span>
                  <span className="text-sm font-medium italic">LU4MH</span>
                </div>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl"></div>
              <img 
                src={LOGO_MAIN} 
                alt="Logo Aconcagua" 
                className="relative w-full max-w-sm md:max-w-md drop-shadow-2xl animate-pulse-slow" 
                style={{ animation: 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mission Section */}
      <section className="py-24 bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold">Nuestra Misión</h2>
            <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Preservar el espíritu de la radioafición a través de la educación técnica, el apoyo en emergencias y la camaradería entre sus miembros en la región de Cuyo.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: 'history_edu', title: 'Fundación', color: 'bg-primary/10 text-primary', desc: 'Con décadas de trayectoria, el club nació del sueño de integrar a la comunidad a través de las ondas de radio.' },
              { icon: 'router', title: 'Equipamiento', color: 'bg-accent/10 text-accent', desc: 'Estaciones de última generación y antenas estratégicamente ubicadas para coberturas locales y globales.' },
              { icon: 'support_agent', title: 'Comunidad', color: 'bg-earth/10 text-earth', desc: 'Apoyo fundamental en situaciones críticas, manteniendo la comunicación cuando otros sistemas fallan.' }
            ].map((card, idx) => (
              <div key={idx} className="p-10 rounded-[2rem] bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 hover:border-primary/50 transition-all group">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${card.color}`}>
                  <span className="material-icons-round text-3xl">{card.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{card.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mountain Banner */}
      <section className="relative h-[450px] flex items-center overflow-hidden">
        <img src={MOUNTAIN_HERO} alt="Andes" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 opacity-40 dark:opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background-light via-transparent to-background-light dark:from-background-dark dark:via-transparent dark:to-background-dark"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <h2 className="text-4xl md:text-5xl font-display font-black leading-tight max-w-3xl mx-auto">
            Transmitiendo desde los <br/><span className="text-primary italic">pies del coloso</span>
          </h2>
          <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 font-medium">
            Bajo la protección del Cerro Aconcagua, unimos fronteras.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
