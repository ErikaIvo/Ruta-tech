import { useState } from 'react';
import { Scissors, CheckCircle2, XCircle, SplitSquareHorizontal } from 'lucide-react';
import { DESCOMPONER_RETOS } from '../data';

const COLORES = {
  entradas: { label: 'Entradas', color: 'bg-sky-100 text-sky-800 border-sky-200' },
  procesos: { label: 'Procesos', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  validaciones: { label: 'Validaciones', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  salidas: { label: 'Salidas', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
};

export default function EntrenadorDescomposicion() {
  const [retoIdx, setRetoIdx] = useState(0);
  const [respuesta, setRespuesta] = useState('');
  const [evaluado, setEvaluado] = useState(false);

  const reto = DESCOMPONER_RETOS[retoIdx];

  function evaluar() {
    setEvaluado(true);
  }

  function cambiarReto(dir: 1 | -1) {
    setRetoIdx((i) => {
      const next = i + dir;
      if (next < 0) return DESCOMPONER_RETOS.length - 1;
      if (next >= DESCOMPONER_RETOS.length) return 0;
      return next;
    });
    setRespuesta('');
    setEvaluado(false);
  }

  const texto = respuesta.toLowerCase();
  const cobertura = (Object.keys(COLORES) as (keyof typeof COLORES)[]).map((bloque) => {
    const palabras = reto.bloquesEsperados[bloque];
    const matched = palabras.filter((p) => {
      const primeras = p.split(' ').slice(0, 2).join(' ').toLowerCase();
      return texto.includes(primeras) || texto.includes(p.toLowerCase().split(' ')[0]);
    });
    return { bloque, matched: matched.length, total: palabras.length, cubierto: matched.length > 0 };
  });

  const bloquesCubiertos = cobertura.filter((c) => c.cubierto).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 text-indigo-600 mb-4">
          <Scissors className="w-5 h-5" />
          <h2 className="text-xl font-bold text-slate-900">Entrenador de Descomposición</h2>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          "Divide y vencerás": todo problema grande se rompe en piezas pequeñas. Antes de programar,
          escribe cómo dividirías este desafío. El sistema evalúa si cubriste los 4 bloques clave:
          <span className="font-semibold text-slate-800"> entradas, procesos, validaciones y salidas</span>.
        </p>

        <div className="flex items-center gap-2 mb-4">
          {DESCOMPONER_RETOS.map((r, i) => (
            <div
              key={r.titulo}
              className={`h-2 flex-1 rounded-full ${i === retoIdx ? 'bg-indigo-500' : i < retoIdx ? 'bg-emerald-400' : 'bg-slate-200'}`}
            />
          ))}
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 mb-4">
          <h3 className="font-bold text-slate-900 text-lg mb-2">{reto.titulo}</h3>
          <p className="text-slate-700 leading-relaxed">{reto.descripcion}</p>
        </div>

        <textarea
          value={respuesta}
          onChange={(e) => {
            setRespuesta(e.target.value);
            setEvaluado(false);
          }}
          rows={8}
          placeholder={'Escribe aquí cómo dividirías el problema. Por ejemplo:\n- Entradas: ...\n- Procesos: ...\n- Validaciones: ...\n- Salidas: ...'}
          className="w-full rounded-xl border border-slate-300 p-4 text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y"
        />

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button
            onClick={evaluar}
            disabled={respuesta.trim().length < 20}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <SplitSquareHorizontal className="w-4 h-4" />
            Evaluar mi descomposición
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => cambiarReto(-1)}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-300 transition-colors"
            >
              Anterior
            </button>
            <button
              onClick={() => cambiarReto(1)}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-300 transition-colors"
            >
              Otro reto
            </button>
          </div>
        </div>
      </div>

      {evaluado && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-1">
            Resultado: {bloquesCubiertos} de 4 bloques clave
          </h3>
          <p className="text-slate-600 mb-6">
            Tu respuesta menciona ideas de estos bloques. Cuanto más cubras, más cerca estás de pensar
            como quien diseña sistemas reales.
          </p>
          <div className="space-y-3">
            {cobertura.map(({ bloque, matched, total, cubierto }) => {
              const info = COLORES[bloque];
              return (
                <div key={bloque} className={`rounded-xl border p-4 ${info.color}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {cubierto ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <XCircle className="w-5 h-5 opacity-60" />
                    )}
                    <span className="font-bold">{info.label}</span>
                    <span className="text-sm ml-auto">
                      {matched}/{total} ideas clave detectadas
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {reto.bloquesEsperados[bloque].map((palabra) => {
                      const mencionada = texto.includes(palabra.toLowerCase().split(' ')[0]);
                      return (
                        <span
                          key={palabra}
                          className={`text-xs px-2 py-1 rounded-full bg-white/70 ${mencionada ? 'line-through opacity-60' : ''}`}
                        >
                          {palabra}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          {bloquesCubiertos < 4 && (
            <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4">
              <p className="text-sm text-amber-900 leading-relaxed">
                <span className="font-semibold">Consejo: </span>
                intenta responder siempre con las 4 preguntas: ¿qué datos entran? ¿qué se hace con
                ellos? ¿qué puede salir mal y hay que validar? ¿qué debe recibir el usuario al final?
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
