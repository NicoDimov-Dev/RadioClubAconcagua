
import React from 'react';
import { Link } from 'react-router-dom';

const Activities: React.FC = () => {
  const recentActivities = [
    {
      title: "Expedición Cerro Aconcagua",
      date: "Oct 24, 2023",
      category: "Field Day",
      icon: "event",
      desc: "Operaciones exitosas en VHF/UHF a 3.000m de altura. Logramos comunicados con operadores de todo el Cono Sur.",
      img: "https://images.unsplash.com/photo-1551709129-270407aca4dd?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Taller Técnico Mensual",
      date: "Nov 02, 2023",
      category: "Meeting",
      icon: "groups",
      desc: "Sesión práctica sobre construcción de antenas y ajuste de ROE para nuevos socios y aspirantes.",
      img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Simulacro de Emergencia",
      date: "Nov 15, 2023",
      category: "Drill",
      icon: "warning",
      desc: "Simulación de caída de red eléctrica y establecimiento de enlaces críticos en toda la provincia de Mendoza.",
      img: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="pt-20">
      <header className="bg-slate-900 text-white py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-display font-bold mb-4">Nuestras Actividades</h1>
          <p className="text-xl text-slate-400 font-medium leading-relaxed">
            Explora los eventos, expediciones y encuentros técnicos que dan vida a nuestra comunidad en Mendoza.
          </p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center justify-between mb-12 border-l-4 border-primary pl-6">
          <div>
            <h2 className="text-3xl font-bold font-display">Actividades Recientes</h2>
            <p className="text-slate-500 mt-1">Lo que hemos estado haciendo últimamente</p>
          </div>
          <Link to="/calendar" className="flex items-center gap-2 text-primary font-bold hover:underline">
            Ver Calendario <span className="material-icons text-sm">chevron_right</span>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {recentActivities.map((act, idx) => (
            <div key={idx} className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-200 dark:border-slate-700">
              <div className="h-56 overflow-hidden relative">
                <img src={act.img} alt={act.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  {act.category}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-primary mb-3">
                  <span className="material-icons-round text-sm">{act.icon}</span>
                  <span className="text-xs font-black uppercase tracking-widest">{act.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 leading-tight group-hover:text-primary transition-colors">{act.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">{act.desc}</p>
                <button className="bg-slate-100 dark:bg-slate-700 hover:bg-primary hover:text-white text-slate-900 dark:text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all">
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Banner */}
      <section className="bg-primary/5 py-24 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row items-center gap-10">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-primary rounded-3xl flex items-center justify-center flex-shrink-0 rotate-3">
              <span className="material-icons-round text-white text-5xl">military_tech</span>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">¿Quieres participar en la próxima expedición?</h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                Estamos organizando una salida de fin de semana para operar en bandas bajas. No importa tu experiencia, siempre hay lugar para un operador más.
              </p>
            </div>
            <button className="whitespace-nowrap bg-slate-900 dark:bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
              Quiero Sumarme
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Activities;
