
import React from 'react';
import { LOGO_SECONDARY } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src={LOGO_SECONDARY} alt="Logo" className="h-12 w-12" />
              <div>
                <h4 className="text-2xl font-display font-bold leading-tight">Radio Club Aconcagua</h4>
                <p className="text-slate-400 font-mono tracking-widest uppercase text-sm">Licencia LU4MH</p>
              </div>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Abierto a todos los entusiastas, técnicos y soñadores que deseen explorar el vasto mundo de la radiofrecuencia en Mendoza. Promoviendo la educación técnica desde 1980.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-wider text-primary">Secciones</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Cursos de Ingreso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Reglamentaciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Calendario de Eventos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Galería de Fotos</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-wider text-primary">Contacto</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-sm text-primary">mail</span> 
                contacto@lu4mh.com.ar
              </li>
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-sm text-primary">phone</span> 
                +54 (261) 123 4567
              </li>
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-sm text-primary">location_on</span> 
                Las Heras, Mendoza, AR
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
          <p>© 2024 Radio Club Aconcagua - LU4MH. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Privacidad</a>
            <a href="#" className="hover:text-slate-300">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
