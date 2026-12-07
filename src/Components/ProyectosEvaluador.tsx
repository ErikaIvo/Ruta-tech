import { useState } from 'react';
import { Rocket, CheckSquare, Square, Sparkles, Bot, Loader2, AlertCircle } from 'lucide-react';
import { AREA_DATA } from '../data';
import { evaluarMotorLocal, evaluarConIA } from '../lib/evaluador';
import type { AreaId, EvaluacionIA } from '../types';

interface Props {
  area: AreaId;
  apiKey: string;
  proveedor: 'openai' | 'gemini';
}

export default function ProyectosEvaluador({ area, apiKey, proveedor }: Props) {
  const data = AREA_DATA[area];
  const [proyectoIdx, setProyectoIdx] = useState(0);
  const [checklistEstado, setChecklistEstado] = useState<Record<string, boolean>>({});
  const [solucion, setSolucion] = useState('');
  const [evaluacion, setEvaluacion] = useState<EvaluacionIA | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const proyecto = data.proyectos[proyectoIdx];

  function toggleCheck(item: string) {
    setChecklistEstado((prev) => ({ ...prev, [`${proyectoIdx}-${item}`]: !prev[`${proyectoIdx}-${item}`] }));
  }

  function cambiarProyecto(dir: 1 | -1) {
    setProyectoIdx((i) => {
      const next = i + dir;
      if (next < 0) return data.proyectos.length - 1;
      if (next >= data.proyectos.length) return 0;
      return next;
    });
    setEvaluacion(null);
    setError(null);
  }

  async function evaluar() {
    setError(null);
    setCargando(true);
    try {
      if (apiKey.trim()) {
        const resultado = await evaluarConIA(solucion, area, proyecto.checklist, apiKey.trim(), proveedor);
        setEvaluacion(resultado);
      } else {
        await new Promise((r) => setTimeout(r, 700));
        setEvaluacion(evaluarMotorLocal(solucion, area, proyecto.checklist));
      }
    } catch (e) {
      const mensaje = e instanceof Error ? e.message : 'Error desconocido';
      setError(`La IA remota no respondió (${mensaje}). Se usó el motor local en su lugar.`);
      setEvaluacion(evaluarMotorLocal(solucion, area, proyecto.checklist));
    } finally {
      setCargando(false);
    }
  }

  const checks = proyecto.checklist.map((c) => ({ item: c, done: Boolean(checklistEstado[`${proyectoIdx}-${c}`]) }));
  const completados = checks.filter((c) => c.done).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 text-indigo-600 mb-4">
          <Rocket className="w-5 h-5" />
          <h2 className="text-xl font-bold text-slate-900">Proyectos desde Cero</h2>
        </div>

        <div className="flex items-center gap-2 mb-4">
          {data.proyectos.map((p, i) => (
            <div
              key={p.titulo}
              className={`h-2 flex-1 rounded-full ${i === proyectoIdx ? 'bg-indigo-500' : 'bg-slate-200'}`}
            />
          ))}
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3 className="font-bold text-slate-900 text-lg">{proyecto.titulo}</h3>
            <span className="text-sm text-slate-500">
              {completados}/{checks.length} requisitos cumplidos
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed mb-4">{proyecto.descripcion}</p>
          <div className="space-y-2">
            {checks.map(({ item, done }) => (
              <button
                key={item}
                onClick={() => toggleCheck(item)}
                className="flex items-start gap-3 w-full text-left group"
              >
                {done ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 shrink-0 mt-0.5 transition-colors" />
                )}
                <span className={`text-slate-800 leading-relaxed ${done ? 'line-through text-slate-500' : ''}`}>
                  {item}
                </span>
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={solucion}
          onChange={(e) => {
            setSolucion(e.target.value);
            setEvaluacion(null);
          }}
          rows={10}
          placeholder={'Escribe aquí tu solución, avance o el código que llevas hasta ahora...'}
          className="w-full rounded-xl border border-slate-300 p-4 font-mono text-sm text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y"
        />

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button
            onClick={evaluar}
            disabled={cargando || solucion.trim().length < 20}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {cargando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {cargando ? 'Evaluando...' : 'Evaluar con Mentor IA'}
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => cambiarProyecto(-1)}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-300 transition-colors"
            >
              Anterior
            </button>
            <button
              onClick={() => cambiarProyecto(1)}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-300 transition-colors"
            >
              Otro proyecto
            </button>
          </div>
        </div>

        {!apiKey && (
          <p className="mt-3 text-xs text-slate-500">
            Modo híbrido activo: sin API key se usa el Motor Evaluador Inteligente local (funciona sin
            internet y nunca comparte tu texto). Puedes conectar OpenAI o Gemini con el botón
            "API Key (Opcional)" del encabezado.
          </p>
        )}

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-4">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900">{error}</p>
          </div>
        )}
      </div>

      {evaluacion && (
        <div className="bg-white rounded-2xl border-2 border-indigo-200 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <Bot className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900">Retroalimentación del Mentor</h3>
          </div>
          <p className="text-xs text-slate-500 mb-6">
            {evaluacion.fuente === 'ia-remota'
              ? 'Generado con IA remota (tu API key)'
              : 'Generado por el Motor Evaluador Inteligente local'}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5">
              <h4 className="font-bold text-emerald-800 mb-3">1) Lo que hiciste bien</h4>
              <ul className="space-y-2">
                {evaluacion.bien.length === 0 && <li className="text-sm text-emerald-900">Aún no detecto fortalezas claras. Revisa la Fase 1 y vuelve a intentarlo.</li>}
                {evaluacion.bien.map((b) => (
                  <li key={b} className="text-sm text-emerald-900 flex items-start gap-2">
                    <CheckSquare className="w-4 h-4 mt-0.5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-5">
              <h4 className="font-bold text-amber-800 mb-3">2) Qué falta afinar</h4>
              <ul className="space-y-2">
                {evaluacion.afinar.length === 0 && <li className="text-sm text-amber-900">¡Nada pendiente! Solución muy sólida.</li>}
                {evaluacion.afinar.map((a) => (
                  <li key={a} className="text-sm text-amber-900 flex items-start gap-2">
                    <Square className="w-4 h-4 mt-0.5 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-indigo-50 border border-indigo-200 p-5">
            <h4 className="font-bold text-indigo-800 mb-2">3) Consejo de mejora</h4>
            <p className="text-sm text-indigo-900 leading-relaxed">{evaluacion.consejo}</p>
          </div>

          <div className="mt-4 rounded-xl bg-slate-900 p-5">
            <p className="text-slate-100 italic leading-relaxed text-center">{evaluacion.fraseMotivacional}</p>
          </div>
        </div>
      )}
    </div>
  );
}
