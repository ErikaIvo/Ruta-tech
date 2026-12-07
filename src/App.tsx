import { useEffect, useState } from 'react';
import { Code2, BarChart3, Wrench, ShieldCheck, Compass, Map, Layers, Scissors, Rocket, Zap, Menu, X } from 'lucide-react';
import BuscadorCamino from './components/BuscadorCamino';
import RutaAprendizaje from './components/RutaAprendizaje';
import MetodologiaTresFases from './components/MetodologiaTresFases';
import EntrenadorDescomposicion from './components/EntrenadorDescomposicion';
import ProyectosEvaluador from './components/ProyectosEvaluador';
import ApiKeyModal from './components/ApiKeyModal';
import { AREAS, AREA_DATA } from './data';
import type { AreaId } from './types';

type Seccion = 'test' | 'rutas' | 'metodo' | 'descomposicion' | 'proyectos';

const ICONOS_AREA: Record<string, typeof Code2> = {
  Code2: Code2,
  BarChart3: BarChart3,
  Wrench: Wrench,
  ShieldCheck: ShieldCheck,
};

const SECCIONES: { id: Seccion; etiqueta: string; icono: typeof Compass }[] = [
  { id: 'test', etiqueta: 'Buscador de Camino', icono: Compass },
  { id: 'rutas', etiqueta: 'Rutas de Aprendizaje', icono: Map },
  { id: 'metodo', etiqueta: 'Método 3 Fases', icono: Layers },
  { id: 'descomposicion', etiqueta: 'Divide y Vencerás', icono: Scissors },
  { id: 'proyectos', etiqueta: 'Proyectos + Mentor IA', icono: Rocket },
];

function App() {
  const [seccion, setSeccion] = useState<Seccion>('test');
  const [areaActiva, setAreaActiva] = useState<AreaId>('desarrollo');
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [proveedor, setProveedor] = useState<'openai' | 'gemini'>('openai');

  useEffect(() => {
    const guardada = localStorage.getItem('rutatech-api-key');
    const provGuardada = localStorage.getItem('rutatech-proveedor');
    if (guardada) setApiKey(guardada);
    if (provGuardada === 'openai' || provGuardada === 'gemini') setProveedor(provGuardada);
  }, []);

  function cambiarApiKey(k: string) {
    setApiKey(k);
    if (k) localStorage.setItem('rutatech-api-key', k);
    else localStorage.removeItem('rutatech-api-key');
  }

  function cambiarProveedor(p: 'openai' | 'gemini') {
    setProveedor(p);
    localStorage.setItem('rutatech-proveedor', p);
  }

  function irARuta(area: AreaId) {
    setAreaActiva(area);
    setSeccion('rutas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cambiarSeccion(s: Seccion) {
    setSeccion(s);
    setMenuAbierto(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <button onClick={() => cambiarSeccion('test')} className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <h1 className="font-extrabold text-lg leading-none tracking-tight">RutaTech</h1>
              <p className="text-[11px] text-slate-500 leading-none mt-0.5">De lógica pura a proyectos reales</p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {SECCIONES.map(({ id, etiqueta, icono: Icono }) => (
              <button
                key={id}
                onClick={() => cambiarSeccion(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  seccion === id ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icono className="w-4 h-4" />
                {etiqueta}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ApiKeyModal apiKey={apiKey} proveedor={proveedor} onApiKeyChange={cambiarApiKey} onProveedorChange={cambiarProveedor} />
            <button
              onClick={() => setMenuAbierto((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Abrir menú"
            >
              {menuAbierto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuAbierto && (
          <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-2 space-y-1">
            {SECCIONES.map(({ id, etiqueta, icono: Icono }) => (
              <button
                key={id}
                onClick={() => cambiarSeccion(id)}
                className={`w-full inline-flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  seccion === id ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icono className="w-4 h-4" />
                {etiqueta}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {seccion === 'test' && (
          <section className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
                Descubre tu camino tech en 5 preguntas
              </h2>
              <p className="text-slate-600 leading-relaxed">
                No necesitas saber programar. Responde con base en cómo piensas y actúas en la vida real:
                RutaTech te dirá qué área encaja contigo y con qué lenguaje empezar.
              </p>
            </div>
            <BuscadorCamino onIrARuta={irARuta} />
          </section>
        )}

        {seccion === 'rutas' && (
          <section className="space-y-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {AREAS.map((id) => {
                const info = AREA_DATA[id].info;
                const Icono = ICONOS_AREA[info.icono] ?? Code2;
                const activo = areaActiva === id;
                return (
                  <button
                    key={id}
                    onClick={() => setAreaActiva(id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border-2 transition-all ${
                      activo
                        ? `${info.bg} ${info.color} border-current`
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <Icono className="w-4 h-4" />
                    {info.nombre}
                  </button>
                );
              })}
            </div>
            <RutaAprendizaje key={areaActiva} area={areaActiva} />
          </section>
        )}

        {seccion === 'metodo' && (
          <section className="space-y-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {AREAS.map((id) => {
                const info = AREA_DATA[id].info;
                const Icono = ICONOS_AREA[info.icono] ?? Code2;
                const activo = areaActiva === id;
                return (
                  <button
                    key={id}
                    onClick={() => setAreaActiva(id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border-2 transition-all ${
                      activo
                        ? `${info.bg} ${info.color} border-current`
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <Icono className="w-4 h-4" />
                    {info.nombre}
                  </button>
                );
              })}
            </div>
            <MetodologiaTresFases key={areaActiva} area={areaActiva} />
          </section>
        )}

        {seccion === 'descomposicion' && <EntrenadorDescomposicion />}

        {seccion === 'proyectos' && (
          <section className="space-y-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {AREAS.map((id) => {
                const info = AREA_DATA[id].info;
                const Icono = ICONOS_AREA[info.icono] ?? Code2;
                const activo = areaActiva === id;
                return (
                  <button
                    key={id}
                    onClick={() => setAreaActiva(id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border-2 transition-all ${
                      activo
                        ? `${info.bg} ${info.color} border-current`
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <Icono className="w-4 h-4" />
                    {info.nombre}
                  </button>
                );
              })}
            </div>
            <ProyectosEvaluador key={areaActiva} area={areaActiva} apiKey={apiKey} proveedor={proveedor} />
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-center text-sm text-slate-500">
          <p className="font-semibold text-slate-700">RutaTech</p>
          <p className="mt-1">Aprende a tu ritmo, con recursos gratuitos y proyectos reales. Hecho para principiantes.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
