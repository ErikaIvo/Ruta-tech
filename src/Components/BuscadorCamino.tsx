import { useMemo, useState } from 'react';
import { Compass, CheckCircle2, ArrowRight, Sparkles, RefreshCw } from 'lucide-react';
import { PREGUNTAS_TEST, calcularRecomendacion } from '../testVocacional';
import { AREA_DATA } from '../data';
import type { AreaId } from '../types';

interface Props {
  onIrARuta: (area: AreaId) => void;
}

export default function BuscadorCamino({ onIrARuta }: Props) {
  const [pasoActual, setPasoActual] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<number, string[]>>({});
  const [terminado, setTerminado] = useState(false);

  const totalPreguntas = PREGUNTAS_TEST.length;
  const pregunta = PREGUNTAS_TEST[pasoActual];
  const seleccionadas = respuestas[pregunta?.id] ?? [];

  const resultado = useMemo(() => {
    if (!terminado) return null;
    const convertido: Record<number, AreaId[]> = {};
    for (const [id, textos] of Object.entries(respuestas)) {
      const numId = Number(id);
      const preg = PREGUNTAS_TEST.find((p) => p.id === numId);
      if (!preg) continue;
      convertido[numId] = textos
        .map((t) => preg.opciones.find((o) => o.texto === t)?.area)
        .filter((a): a is AreaId => Boolean(a));
    }
    return calcularRecomendacion(convertido);
  }, [terminado, respuestas]);

  function toggleOpcion(texto: string) {
    setRespuestas((prev) => {
      const actuales = prev[pregunta.id] ?? [];
      const nuevas = actuales.includes(texto)
        ? actuales.filter((t) => t !== texto)
        : [...actuales, texto];
      return { ...prev, [pregunta.id]: nuevas };
    });
  }

  const puedeAvanzar = seleccionadas.length >= 2;

  function siguiente() {
    if (pasoActual + 1 < totalPreguntas) {
      setPasoActual(pasoActual + 1);
    } else {
      setTerminado(true);
    }
  }

  function reiniciar() {
    setPasoActual(0);
    setRespuestas({});
    setTerminado(false);
  }

  if (terminado && resultado) {
    const areaInfo = AREA_DATA[resultado.areaGanadora].info;
    const Icono = areaInfo.icono === 'Code2' ? Sparkles : Sparkles;
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-600 mb-4">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-sm font-semibold">Test completado</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Tu camino ideal: {areaInfo.nombre}
          </h2>
          <p className="text-slate-600 leading-relaxed">{areaInfo.descripcion}</p>

          <div className={`mt-6 rounded-xl border p-5 ${areaInfo.bg}`}>
            <div className="flex items-center gap-2 mb-2">
              <Icono className={`w-5 h-5 ${areaInfo.color}`} />
              <h3 className="font-semibold text-slate-900">Mejor lenguaje para empezar</h3>
            </div>
            <p className={`text-lg font-bold ${areaInfo.color}`}>{areaInfo.lenguaje}</p>
            <p className="text-sm text-slate-700 mt-2 leading-relaxed">{areaInfo.porQueLenguaje}</p>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-slate-900 mb-3">Tu perfil por área</h4>
            <div className="space-y-2">
              {(['desarrollo', 'datos', 'soporte', 'ciber'] as AreaId[]).map((id) => {
                const info = AREA_DATA[id].info;
                const total = Object.values(resultado.puntajes).reduce((a, b) => a + b, 0) || 1;
                const pct = Math.round((resultado.puntajes[id] / total) * 100);
                return (
                  <div key={id} className="flex items-center gap-3">
                    <span className="text-sm text-slate-700 w-40 shrink-0">{info.nombre}</span>
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${id === 'desarrollo' ? 'bg-indigo-500' : id === 'datos' ? 'bg-emerald-500' : id === 'soporte' ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${pct}%` }}
                        aria-label={`${info.nombre}: ${pct}%`}
                      />
                    </div>
                    <span className="text-sm font-medium text-slate-600 w-12 text-right">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onIrARuta(resultado.areaGanadora)}
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-3 rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Ver mi ruta de aprendizaje
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={reiniciar}
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 font-semibold px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Repetir el test
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 text-indigo-600 mb-4">
          <Compass className="w-5 h-5" />
          <h2 className="text-xl font-bold text-slate-900">Buscador de Camino</h2>
        </div>

        <div className="flex items-center gap-2 mb-6">
          {PREGUNTAS_TEST.map((p, i) => (
            <div
              key={p.id}
              className={`h-2 flex-1 rounded-full transition-colors ${
                i < pasoActual ? 'bg-emerald-500' : i === pasoActual ? 'bg-indigo-500' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        <p className="text-sm text-slate-500 mb-2">
          Pregunta {pasoActual + 1} de {totalPreguntas}
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug mb-2">
          {pregunta.situacion}
        </h3>
        <p className="text-sm text-slate-500 mb-5">
          Selecciona al menos 2 opciones que te representen (pueden ser varias).
        </p>

        <div className="space-y-3">
          {pregunta.opciones.map((op) => {
            const activo = seleccionadas.includes(op.texto);
            return (
              <button
                key={op.texto}
                onClick={() => toggleOpcion(op.texto)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  activo
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-slate-200 bg-white hover:border-indigo-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
                      activo ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                    }`}
                  >
                    {activo && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-slate-800 leading-relaxed">{op.texto}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setPasoActual((p) => Math.max(0, p - 1))}
            disabled={pasoActual === 0}
            className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Anterior
          </button>
          <button
            onClick={siguiente}
            disabled={!puedeAvanzar}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {pasoActual + 1 === totalPreguntas ? 'Ver mi resultado' : 'Siguiente'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
