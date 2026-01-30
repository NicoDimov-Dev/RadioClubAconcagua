
import React from 'react';

const Resources: React.FC = () => {
  return (
    <div className="pt-20">
      <header className="bg-slate-900 text-white py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-accent opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-display font-bold mb-4">Recursos Técnicos</h1>
          <p className="text-xl text-slate-400 font-medium leading-relaxed">
            Documentación técnica, guías de estudio y software especializado para la radioafición moderna.
          </p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Documentation Section */}
          <div className="space-y-8">
            <h3 className="flex items-center gap-3 text-2xl font-bold font-display border-b border-slate-200 dark:border-slate-700 pb-4">
              <span className="material-icons-round text-accent">menu_book</span> Guías y Manuales
            </h3>
            <div className="space-y-4">
              {[
                { title: "Plan de Repetidoras Aconcagua (2024)", desc: "Listado actualizado de repetidoras VHF/UHF en la región de Cuyo.", icon: "picture_as_pdf" },
                { title: "Guía de Estudio para Aspirantes", desc: "Material completo para los exámenes de categoría Novice y General en Argentina.", icon: "description" },
                { title: "Diseños de Antenas de Hilo DIY", desc: "Diseños simples y efectivos para espacios reducidos en bandas de HF.", icon: "settings_input_antenna" },
                { title: "Manual de Operación en Emergencias", desc: "Protocolos y frecuencias críticas para situaciones de catástrofe.", icon: "emergency" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 p-6 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all cursor-pointer group shadow-sm hover:shadow-md border border-slate-100 dark:border-slate-700">
                  <div className="bg-accent/10 p-3 rounded-xl text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <span className="material-icons-round">{item.icon}</span>
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <span className="material-icons-round text-slate-300 group-hover:text-accent transition-colors">download</span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Software Section */}
          <div className="space-y-8">
            <h3 className="flex items-center gap-3 text-2xl font-bold font-display border-b border-slate-200 dark:border-slate-700 pb-4">
              <span className="material-icons-round text-accent">terminal</span> Software para Radioaficionados
            </h3>
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border-t-4 border-accent shadow-sm border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-accent/10 p-2 rounded-lg text-accent">
                    <span className="material-icons-round">settings_input_component</span>
                  </div>
                  <h4 className="font-bold text-xl">Gestión de Memorias CHIRP</h4>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                  Descarga archivos de configuración .IMG para radios Baofeng, Yaesu e Icom precargados con las repetidoras locales y frecuencias de emergencia.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-xs font-black text-accent uppercase tracking-widest hover:underline">
                  Descargar Archivos .IMG <span className="material-icons-round text-sm">file_download</span>
                </a>
              </div>

              <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border-t-4 border-accent shadow-sm border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-accent/10 p-2 rounded-lg text-accent">
                    <span className="material-icons-round">cell_tower</span>
                  </div>
                  <h4 className="font-bold text-xl">Configuración Modos Digitales</h4>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                  Tutoriales paso a paso para configurar FT8, JS8Call y Winlink en sistemas Windows y Linux para estaciones de Mendoza.
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-xs font-black text-accent uppercase tracking-widest hover:underline">
                  Ver Tutoriales <span className="material-icons-round text-sm">launch</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Useful Links Section */}
      <section className="bg-slate-50 dark:bg-slate-900/40 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold">Enlaces de Interés</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'ENACOM Argentina', url: 'https://www.enacom.gob.ar/' },
              { name: 'Radio Club Argentino', url: 'https://www.lu4aa.org/' },
              { name: 'IARU Region 2', url: 'https://www.iaru-r2.org/' },
              { name: 'Solar Ham Data', url: 'https://www.solarham.net/' }
            ].map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="p-6 bg-white dark:bg-slate-800 rounded-2xl text-center font-bold text-slate-700 dark:text-slate-300 shadow-sm border border-slate-100 dark:border-slate-700 hover:text-accent hover:border-accent transition-all">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
