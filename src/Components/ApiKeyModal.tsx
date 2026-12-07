import { useState } from 'react';
import { KeyRound, X, ShieldCheck } from 'lucide-react';

interface Props {
  apiKey: string;
  proveedor: 'openai' | 'gemini';
  onApiKeyChange: (key: string) => void;
  onProveedorChange: (p: 'openai' | 'gemini') => void;
}

export default function ApiKeyModal({ apiKey, proveedor, onApiKeyChange, onProveedorChange }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [borradorKey, setBorradorKey] = useState(apiKey);
  const [borradorProv, setBorradorProv] = useState(proveedor);

  function guardar() {
    onApiKeyChange(borradorKey.trim());
    onProveedorChange(borradorProv);
    setAbierto(false);
  }

  return (
    <>
      <button
        onClick={() => setAbierto(true)}
        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
          apiKey
            ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
            : 'bg-white text-slate-500 border-slate-300 hover:border-indigo-300 hover:text-indigo-600'
        }`}
        title="Conecta OpenAI o Gemini para evaluaciones con IA real (opcional)"
      >
        <KeyRound className="w-3.5 h-3.5" />
        API Key (Opcional)
      </button>

      {abierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50" onClick={() => setAbierto(false)}>
          <div
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-md w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Mentor IA (opcional)</h3>
              <button onClick={() => setAbierto(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4 flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-900 leading-relaxed">
                RutaTech funciona al 100% sin API key gracias al Motor Evaluador Inteligente local. Si
                quieres evaluaciones con IA real, pega aquí tu clave: se guarda solo en tu navegador y
                viaja únicamente al proveedor que elijas.
              </p>
            </div>

            <label className="block text-sm font-medium text-slate-700 mb-2">Proveedor</label>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {(['openai', 'gemini'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setBorradorProv(p)}
                  className={`px-4 py-2.5 rounded-xl font-medium text-sm border-2 transition-all ${
                    borradorProv === p
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 text-slate-600 hover:border-indigo-300'
                  }`}
                >
                  {p === 'openai' ? 'OpenAI' : 'Google Gemini'}
                </button>
              ))}
            </div>

            <label className="block text-sm font-medium text-slate-700 mb-2">Clave de API</label>
            <input
              type="password"
              value={borradorKey}
              onChange={(e) => setBorradorKey(e.target.value)}
              placeholder={borradorProv === 'openai' ? 'sk-...' : 'AIza...'}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-4"
            />

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setBorradorKey('');
                  onApiKeyChange('');
                  setAbierto(false);
                }}
                className="flex-1 px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-300 transition-colors font-medium"
              >
                Borrar clave
              </button>
              <button
                onClick={guardar}
                className="flex-1 bg-indigo-600 text-white font-semibold px-4 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
