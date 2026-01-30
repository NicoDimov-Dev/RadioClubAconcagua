
import React from 'react';

const Calendar: React.FC = () => {
  const upcomingEvents = [
    {
      day: '04',
      month: 'MAY',
      year: '2024',
      title: 'Inicio Curso Aspirante',
      tag: 'CURSO',
      tagColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      desc: 'Comienza la capacitación teórica y práctica para obtener la señal distintiva inicial. Cupos limitados.',
      time: '15:00 HS',
      location: 'Sede Social Las Heras'
    },
    {
      day: '11',
      month: 'MAY',
      year: '2024',
      title: 'Concurso CW Aconcagua',
      tag: 'CONCURSO',
      tagColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      desc: 'Competencia anual de telegrafía en bandas de 40m y 80m. Abierto a todas las categorías.',
      time: '18:00 HS',
      location: 'Todas las Bandas'
    },
    {
      day: '18',
      month: 'MAY',
      year: '2024',
      title: 'Charla: Modos Digitales',
      tag: 'TALLER',
      tagColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
      desc: 'Introducción al FT8 y JS8Call. Configuración de interfaces y software para principiantes.',
      time: '10:30 HS',
      location: 'Aula Técnica / Meet'
    },
    {
      day: '01',
      month: 'JUN',
      year: '2024',
      title: 'Activación SOTA - Cerro Arco',
      tag: 'EXPEDICIÓN',
      tagColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      desc: 'Activación de la cumbre del Cerro Arco en VHF/UHF. Caminata grupal desde la base.',
      time: '08:00 HS',
      location: 'Cerro Arco, Mendoza'
    },
    {
      day: '15',
      month: 'JUN',
      year: '2024',
      title: 'Asamblea General Ordinaria',
      tag: 'REUNIÓN',
      tagColor: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
      desc: 'Reunión anual de socios para revisión de memoria, balance y proyectos del club.',
      time: '20:30 HS',
      location: 'Sede Social Las Heras'
    },
    {
      day: '29',
      month: 'JUN',
      year: '2024',
      title: 'Examen Final de Categoría',
      tag: 'EXAMEN',
      tagColor: 'bg-primary text-white',
      desc: 'Mesa examinadora oficial con veedores de ENACOM para ascenso de categoría.',
      time: '14:00 HS',
      location: 'Sede Social Las Heras'
    }
  ];

  return (
    <div className="pt-20 bg-background-light dark:bg-background-dark min-h-screen">
      <header className="bg-slate-900 text-white py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-display font-bold mb-4">Próximos Eventos</h1>
          <p className="text-xl text-slate-400 font-medium leading-relaxed">
            Cronograma de actividades, cursos y concursos del Radio Club Aconcagua para los próximos meses.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event, index) => (
            <div 
              key={index} 
              className="group bg-white dark:bg-slate-800 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-700 flex flex-col h-full overflow-hidden"
            >
              {/* Date Header */}
              <div className="p-8 pb-0 flex items-start justify-between">
                <div className="flex flex-col items-center justify-center w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-700 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="text-3xl font-black leading-none">{event.day}</span>
                  <span className="text-xs font-bold uppercase">{event.month}</span>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase ${event.tagColor}`}>
                  {event.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-8 flex-grow">
                <h3 className="text-2xl font-bold font-display mb-3 group-hover:text-primary transition-colors leading-tight">
                  {event.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {event.desc}
                </p>
                
                <div className="space-y-3 pt-4 border-t border-slate-50 dark:border-slate-700/50">
                  <div className="flex items-center gap-3 text-slate-400">
                    <span className="material-icons-round text-sm text-primary">schedule</span>
                    <span className="text-xs font-bold">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-400">
                    <span className="material-icons-round text-sm text-primary">location_on</span>
                    <span className="text-xs font-bold">{event.location}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-8 pt-0">
                <button className="w-full bg-slate-100 dark:bg-slate-700 group-hover:bg-primary group-hover:text-white text-slate-900 dark:text-white py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2">
                  Más Información
                  <span className="material-icons-round text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Informational Footer */}
        <div className="mt-24 p-12 bg-white dark:bg-slate-800 rounded-[3rem] border border-slate-100 dark:border-slate-700 text-center">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="material-icons-round text-3xl">help_outline</span>
          </div>
          <h2 className="text-2xl font-display font-bold mb-4">¿Tienes dudas sobre algún evento?</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-8">
            Si necesitas más información sobre los requisitos para los cursos o cómo participar en los concursos, no dudes en contactarnos a través de nuestra secretaría.
          </p>
          <a href="mailto:contacto@lu4mh.com.ar" className="inline-flex items-center gap-2 bg-slate-900 dark:bg-primary text-white px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-transform">
            Contactar Secretaría <span className="material-icons-round">mail</span>
          </a>
        </div>
      </main>
    </div>
  );
};

export default Calendar;
