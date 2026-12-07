import type { AreaId, EvaluacionIA } from '../types';
import { AREA_DATA } from '../data';

const PALABRAS_CLAVE: Record<AreaId, string[]> = {
  desarrollo: ['def ', 'function', 'const ', 'let ', 'var ', 'print', 'console.log', 'return', 'if', 'for', 'while', '=>', '{', '}', '(', ')'],
  datos: ['promedio', 'media', 'mediana', 'pandas', 'sum', 'count', 'groupby', 'csv', 'total', 'gráfico', 'grafico', 'estad', 'outlier', 'atípico', 'atipico'],
  soporte: ['ping', 'ipconfig', 'ifconfig', 'ip ', 'dns', 'router', 'wi-fi', 'wifi', 'comando', 'terminal', 'paso', 'verificar', 'revisar', ' cable', 'diagnóstico', 'diagnostico'],
  ciber: ['contraseña', 'password', 'cifrar', 'cifrado', 'phishing', 'https', 'doble factor', '2fa', 'validar', 'autentic', 'actualizar', 'vulnerabilidad', 'log'],
};

const BUENAS_PRACTICAS = [
  'document', 'comentario', 'prueba', 'test', 'caso', 'función', 'funcion', 'reutil', 'claro', 'simple',
];

function dividirEnIdeas(texto: string): string[] {
  return texto
    .split(/[.\n;]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 3);
}

export function evaluarMotorLocal(solucion: string, area: AreaId, checklist: string[]): EvaluacionIA {
  const texto = solucion.toLowerCase();
  const ideas = dividirEnIdeas(solucion);
  const bien: string[] = [];
  const afinar: string[] = [];

  if (solucion.trim().length > 120) {
    bien.push('Tu respuesta tiene suficiente detalle: eso demuestra que piensas antes (y mientras) escribes.');
  } else {
    afinar.push('La respuesta es corta. Intenta explicar el porqué de cada decisión, no solo el qué.');
  }

  const clavesArea = PALABRAS_CLAVE[area];
  const encontradas = clavesArea.filter((k) => texto.includes(k));
  if (encontradas.length >= 3) {
    bien.push(`Usas vocabulario propio del área (${encontradas.slice(0, 3).map((k) => `"${k.trim()}"`).join(', ')}, ...): señal clara de que estás en el camino correcto.`);
  } else if (encontradas.length > 0) {
    afinar.push(`Mencionas algunos términos del área, pero puedes profundizar. Palabras clave esperadas: ${clavesArea.slice(0, 4).map((k) => `"${k.trim()}"`).join(', ')}.`);
  } else {
    afinar.push(`No detecto vocabulario técnico de ${AREA_DATA[area].info.nombre}. Repasa la Fase 1 del método y vuelve a intentarlo.`);
  }

  const practicas = BUENAS_PRACTICAS.filter((p) => texto.includes(p));
  if (practicas.length > 0) {
    bien.push(`Hablas de buenas prácticas (${practicas[0]}): los profesionales se distinguen por eso.`);
  } else {
    afinar.push('No mencionas cómo probarías ni documentarías tu solución: agregar eso eleva mucho tu trabajo.');
  }

  const mencionaValidacion = ['valid', 'si ', 'condición', 'condicion', 'error', 'falta', 'vacío', 'vacio'].some((k) => texto.includes(k));
  if (mencionaValidacion) {
    bien.push('Consideras casos donde algo puede salir mal (validaciones o condiciones): eso es pensamiento de ingeniería.');
  } else {
    afinar.push('Parece que no contemplas qué pasa si los datos están vacíos o son incorrectos. Siempre pregunta: ¿y si el usuario se equivoca?');
  }

  if (checklist.length > 0 && ideas.length >= checklist.length) {
    bien.push(`Tu solución toca al menos ${ideas.length} ideas distintas, similar a la cantidad de requisitos del checklist.`);
  }

  const consejos = [
    'Antes de escribir más código, dibuja en papel el flujo completo: entrada → proceso → salida. Te ahorrarás horas de depuración.',
    'Practica explicar tu solución en voz alta como si se lo contaras a un niño: si lo logras, es que de verdad lo entendiste.',
    'Compara tu solución con la de otro estudiante o tutorial: no para copiar, sino para descubrir caminos que no viste.',
    'Divide tu solución en funciones pequeñas: cada una debe hacer UNA sola cosa y hacerla bien.',
    'Escribe al menos un caso de prueba con datos raros (vacío, cero, negativo) antes de dar tu proyecto por terminado.',
  ];
  const consejo = consejos[Math.floor(Math.random() * consejos.length)];

  const frases = AREA_DATA[area].info.fraseMotivacional;
  const logros = [
    '¡Logro desbloqueado: escribiste una solución de verdad! Eso ya te pone adelante de quien solo ve videos.',
    'Cada línea que escribes es una neurona que se conecta. ¡Vas genial!',
    'El hecho de intentar resolverlo antes de ver la respuesta te convierte en aprendiz activo, no pasivo. Sigue así.',
    'No importa si está perfecto: importa que lo intentaste con tus propias palabras. Eso es aprender de verdad.',
    `Recuerda: "${frases}"`,
  ];
  const fraseMotivacional = logros[Math.floor(Math.random() * logros.length)];

  return { bien, afinar, consejo, fraseMotivacional, fuente: 'motor-local' };
}

export async function evaluarConIA(
  solucion: string,
  area: AreaId,
  checklist: string[],
  apiKey: string,
  proveedor: 'openai' | 'gemini'
): Promise<EvaluacionIA> {
  const areaInfo = AREA_DATA[area].info;
  const prompt = `Eres un mentor técnico experto en ${areaInfo.nombre}. Evalúa la siguiente solución de un principiante para el proyecto con estos requisitos: ${checklist.join('; ')}.
Solución del estudiante:
"""
${solucion}
"""
Responde EXCLUSIVAMENTE en JSON válido con esta estructura:
{"bien": ["..."], "afinar": ["..."], "consejo": "...", "fraseMotivacional": "..."}
Tono: motivador, claro, en español, sin tecnicismos innecesarios para un principiante.`;

  let raw: string;
  if (proveedor === 'openai') {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
      }),
    });
    if (!res.ok) throw new Error(`OpenAI respondió ${res.status}`);
    const data = await res.json();
    raw = data.choices?.[0]?.message?.content ?? '';
  } else {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      }
    );
    if (!res.ok) throw new Error(`Gemini respondió ${res.status}`);
    const data = await res.json();
    raw = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  }

  const parsed = JSON.parse(raw) as Partial<EvaluacionIA>;
  return {
    bien: Array.isArray(parsed.bien) ? parsed.bien : [],
    afinar: Array.isArray(parsed.afinar) ? parsed.afinar : [],
    consejo: parsed.consejo ?? 'Sigue practicando: la constancia vence al talento.',
    fraseMotivacional: parsed.fraseMotivacional ?? areaInfo.fraseMotivacional,
    fuente: 'ia-remota',
  };
}
