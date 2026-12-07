import { useState } from 'react';
import { Lightbulb, Zap, Award, Quote, Sparkles, RefreshCw, Code2, BarChart3, Wrench, ShieldCheck } from 'lucide-react';
import { AREA_DATA, GENERADORES } from '../data';
import type { AreaId, Ejercicio } from '../types';

interface Props {
  area: AreaId;
}

const ICONOS: Record<string, typeof Code2> = {
  Code2: Code2,
  BarChart3: BarChart3,
  Wrench: Wrench,
  ShieldCheck: ShieldCheck,
};

export default function MetodologiaTresFases({ area }: Props) {  const data = AREA_DATA[area];
  const generador = GENERADORES[area];
  const Icono = ICONOS[data.info.icono] ?? Code2;

  const [fase, setFase] = useState<1 | 2 | 3>(1);
  const [opcionFase2, setOpcionFase2] = useState<number | null>(null);
  const [ejercicioIdx, setEjercicioIdx] = useState(0);
  const [pistaVisible, setPistaVisible] = useState(false);
  const [retoGenerado, setRetoGenerado] = useState(() => generarReto(generador));

  const ejercicio = data.ejercicios[ejercicioIdx];
  const reto = data.retoAntiMemorizacion;

  function generarReto(g: typeof generador) {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const escenario = pick(g.escenarios);
    const v1 = pick(g.variables);
    let v2 = pick(g.variables);
    if (v2 === v1) v2 = g.variables[(g.variables.indexOf(v1) + 1) % g.variables.length];
    const objetivo = pick(g.objetivos);
    const pista = pick(g.pistas);
    return {
      enunciado: `Imagina ${escenario}. Necesitas trabajar con ${v1} y ${v2}. Tu tarea: ${objetivo}.`,
      pista,
    };
  }

  function nuevoReto() {
    setRetoGenerado(generarReto(generador));
    setPistaVisible(false);
  }

  function cambiarEjercicio(dir: 1 | -1) {
    setEjercicioIdx((i) => {
      const next = i + dir;
      if (next < 0) return data.ejercicios.length - 1;
      if (next >= data.ejercicios.length) return 0;
      return next;
    });
    setPistaVisible(false);
  }

  const fase2Respondida = opcionFase2 !== null;
  const fase2Correcta = opcionFase2 === reto.correcta;

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-6 sm:p-8 ${data.info.bg}`}>
        <div className="flex items-center gap-2 mb-3">
          <Icono className={`w-6 h-6 ${data.info.color}`} />
          <h2 className="text-2xl font-bold text-slate-900">Método RutaTech: 3 Fases</h2>
        </div>
        <div className="flex items-start gap-3">
          <Quote className="w-8 h-8 text-slate-300 shrink-0" />
          <p className="text-lg sm:text-xl font-medium text-slate-800 italic leading-relaxed">
            {data.info.fraseMotivacional}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        {([
          { n: 1, titulo: 'Concepto Clave' },
          { n: 2, titulo: 'Reto Anti-Memorización' },
          { n: 3, titulo: 'Práctica Progresiva' },
        ]).map((f) => (
          <button
            key={f.n}
            onClick={() => setFase(f.n as 1 | 2 | 3)}
            className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all border-2 ${
              fase === f.n
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'
            }`}
          >
            Fase {f.n}: {f.titulo}
          </button>
        ))}
      </div>

      {fase === 1 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-1">Fase 1: Concepto Clave</h3>
          <p className="text-slate-600 mb-6">
            Antes de escribir una línea de código, entendemos las ideas con ejemplos de la vida real.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.conceptos.map((c) => (
              <div key={c.termino} className="rounded-xl border border-slate-200 p-5 hover:border-indigo-200 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-5 h-5 text-amber-500" />
                  <h4 className="font-bold text-slate-900">{c.termino}</h4>
                </div>
                <p className="text-sm text-slate-700 mb-3 leading-relaxed">
                  <span className="font-semibold text-amber-700">Analogía: </span>
                  {c.analogy}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">{c.explicacion}</p>
              </div>
            ))}
          </div>
          <button
            onClick={() => setFase(2)}
            className="mt-6 inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Ya entiendo los conceptos, ir al reto
            <Zap className="w-4 h-4" />
          </button>
        </div>
      )}

      {fase === 2 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-1">Fase 2: Reto Anti-Memorización</h3>
          <p className="text-slate-600 mb-6">
            No basta con recordar: demuestra que entiendes con un caso que no viene en el libro.
          </p>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
            <p className="font-medium text-slate-900 leading-relaxed mb-4">{reto.pregunta}</p>
            <div className="space-y-2">
              {reto.opciones.map((op, i) => {
                let estilo = 'border-slate-200 bg-white hover:border-indigo-300';
                if (fase2Respondida) {
                  if (i === reto.correcta) estilo = 'border-emerald-500 bg-emerald-50';
                  else if (i === opcionFase2) estilo = 'border-rose-400 bg-rose-50';
                }
                return (
                  <button
                    key={op}
                    onClick={() => !fase2Respondida && setOpcionFase2(i)}
                    disabled={fase2Respondida}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${estilo} disabled:cursor-default`}
                  >
                    <span className="text-slate-800">{op}</span>
                  </button>
                );
              })}
            </div>
            {fase2Respondida && (
              <div
                className={`mt-4 rounded-xl p-4 border ${
                  fase2Correcta ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
                }`}
              >
                <p className={`font-semibold mb-1 ${fase2Correcta ? 'text-emerald-800' : 'text-amber-800'}`}>
                  {fase2Correcta ? 'Correcto: piensas como alguien de esta área.' : 'Casi. Lee de nuevo con calma:'}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">{reto.explicacion}</p>
                <button
                  onClick={() => setFase(3)}
                  className="mt-4 inline-flex items-center gap-2 bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors"
                >
                  Continuar a la práctica
                  <Award className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {fase === 3 && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <h3 className="text-xl font-bold text-slate-900">Fase 3: Práctica Progresiva</h3>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">
                  Ejercicio {ejercicioIdx + 1} de {data.ejercicios.length}
                </span>
              </div>
            </div>

            <EjercicioCard ejercicio={ejercicio} pistaVisible={pistaVisible} onTogglePista={() => setPistaVisible((v) => !v)} />

            <div className="mt-4 flex items-center justify-between">
              <button
                onClick={() => cambiarEjercicio(-1)}
                className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Anterior
              </button>
              <button
                onClick={() => cambiarEjercicio(1)}
                className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Siguiente
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-indigo-200 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h3 className="text-xl font-bold text-slate-900">Generador Infinito de Retos</h3>
            </div>
            <p className="text-slate-600 mb-4">
              Combina escenarios y variables al azar para que nunca dejes de practicar.
            </p>
            <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-5">
              <p className="text-slate-800 leading-relaxed">{retoGenerado.enunciado}</p>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={nuevoReto}
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
              >
                <RefreshIcon />
                Generar Nuevo Reto
              </button>
              <button
                onClick={() => setPistaVisible((v) => !v)}
                className="inline-flex items-center justify-center gap-2 bg-amber-100 text-amber-800 font-semibold px-5 py-2.5 rounded-xl hover:bg-amber-200 transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                {pistaVisible ? 'Ocultar pista' : 'Dame una pista'}
              </button>
            </div>
            {pistaVisible && (
              <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-4">
                <p className="text-sm text-amber-900 leading-relaxed">
                  <span className="font-semibold">Pista: </span>
                  {retoGenerado.pista}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function RefreshIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  );
}

export function EjercicioCard({
  ejercicio,
  pistaVisible,
  onTogglePista,
}: {
  ejercicio: Ejercicio;
  pistaVisible: boolean;
  onTogglePista: () => void;
}) {
  const nivelInfo = {
    0: { etiqueta: 'Nivel 0: Lógica pura', color: 'bg-emerald-100 text-emerald-800' },
    1: { etiqueta: 'Nivel 1: Pseudocódigo guiado', color: 'bg-amber-100 text-amber-800' },
    2: { etiqueta: 'Nivel 2: Código real', color: 'bg-indigo-100 text-indigo-800' },
  }[ejercicio.nivel];

  return (
    <div className="rounded-xl border border-slate-200 p-5">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${nivelInfo.etiqueta}`}>
          {nivelInfo.etiqueta}
        </span>
        <h4 className="font-bold text-slate-900">{ejercicio.titulo}</h4>
      </div>
      <p className="text-slate-700 leading-relaxed mb-4">{ejercicio.enunciado}</p>
      <button
        onClick={onTogglePista}
        className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 font-medium text-sm px-4 py-2 rounded-lg hover:bg-amber-200 transition-colors"
      >
        <Lightbulb className="w-4 h-4" />
        Dame una pista
      </button>
      {pistaVisible && (
        <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 p-4">
          <p className="text-sm text-amber-900 leading-relaxed">
            <span className="font-semibold">Pista: </span>
            {ejercicio.pista}
          </p>
        </div>
      )}
    </div>
  );
}
