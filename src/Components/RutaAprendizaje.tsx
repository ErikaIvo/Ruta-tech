import { Quote, BookOpenCheck, ExternalLink } from 'lucide-react';
import { AREA_DATA, GENERADORES } from '../data';
import { useState } from 'react';
import type { AreaId } from '../types';

interface Props {
  area: AreaId;
}

export default function RutaAprendizaje({ area }: Props) {
  const data = AREA_DATA[area];
  const IconoArea = BookOpenCheck;
  const [pistaGenerador, setPistaGenerador] = useState(false);
  const generador = GENERADORES[area];
  const [retoExtra, setRetoExtra] = useState<{ enunciado: string; pista: string } | null>(null);

  function nuevoRetoRapido() {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const escenario = pick(generador.escenarios);
    const v1 = pick(generador.variables);
    let v2 = pick(generador.variables);
    if (v2 === v1) v2 = generador.variables[(generador.variables.indexOf(v1) + 1) % generador.variables.length];
    setRetoExtra({
      enunciado: `Caso: en ${escenario} trabajas con ${v1} y ${v2}. Objetivo: ${pick(generador.objetivos)}.`,
      pista: pick(generador.pistas),
    });
    setPistaGenerador(false);
  }

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-6 sm:p-8 ${data.info.bg}`}>
        <div className="flex items-center gap-2 mb-3">
          <IconoArea className={`w-6 h-6 ${data.info.color}`} />
          <h2 className="text-2xl font-bold text-slate-900">Ruta: {data.info.nombre}</h2>
        </div>
        <div className="flex items-start gap-3">
          <Quote className="w-8 h-8 text-slate-300 shrink-0" />
          <p className="text-lg sm:text-xl font-medium text-slate-800 italic leading-relaxed">
            {data.info.fraseMotivacional}
          </p>
        </div>
        <p className="mt-4 text-slate-700 leading-relaxed">{data.info.descripcion}</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-1">Recursos 100% gratuitos</h3>
        <p className="text-slate-600 mb-6">
          Curados para empezar sin pagar un centavo. Todos en español o con subtítulos.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {data.recursos.map((r) => (
            <a
              key={r.nombre}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-slate-200 p-5 hover:border-emerald-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {r.etiqueta}
                </span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">{r.nombre}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{r.descripcion}</p>
            </a>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Plan sugerido paso a paso</h3>
        <ol className="space-y-4">
          {[
            `Empieza por "${data.recursos[0].nombre}" para tener la base práctica.`,
            'Refuerza la teoría con la Fase 1 del Método RutaTech (pestaña "Método 3 Fases").',
            'Practica con los ejercicios de Nivel 0 y 1 hasta que se sientan fáciles.',
            'Salta a los retos del Generador Infinito cuando domines el Nivel 2.',
            'Construye uno de los Proyectos desde Cero y evalúalo con el Mentor IA.',
          ].map((paso, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="shrink-0 w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-slate-700 leading-relaxed pt-0.5">{paso}</span>
            </li>
          ))}
        </ol>
      </div>

      {retoExtra && (
        <div className="bg-white rounded-2xl border border-indigo-200 p-6 sm:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-3">Reto rápido del día</h3>
          <p className="text-slate-800 leading-relaxed mb-4">{retoExtra.enunciado}</p>
          <button
            onClick={() => setPistaGenerador((v) => !v)}
            className="text-sm font-medium text-amber-700 hover:text-amber-800 underline"
          >
            {pistaGenerador ? 'Ocultar pista' : 'Dame una pista'}
          </button>
          {pistaGenerador && (
            <p className="mt-3 text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3 leading-relaxed">
              {retoExtra.pista}
            </p>
          )}
        </div>
      )}

      <div className="flex justify-center">
        <button
          onClick={nuevoRetoRapido}
          className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-5 py-3 rounded-xl border-2 border-indigo-200 hover:border-indigo-400 transition-colors"
        >
          <Sparkle />
          Dame un reto rápido de {data.info.nombre}
        </button>
      </div>
    </div>
  );
}

function Sparkle() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l2.09 6.26L20 10l-5.91 1.74L12 18l-2.09-6.26L4 10l5.91-1.74L12 2z" />
    </svg>
  );
}
