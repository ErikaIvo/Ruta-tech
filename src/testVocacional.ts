import type { AreaId } from './types';

export interface PreguntaTest {
  id: number;
  situacion: string;
  opciones: { texto: string; area: AreaId }[];
}

// Opciones deliberadamente no obvias: cada situación cotidiana revela una aptitud
// sin nombrar el área directamente.
export const PREGUNTAS_TEST: PreguntaTest[] = [
  {
    id: 1,
    situacion:
      'Te regalan un mueble con muchas piezas sin instrucción. ¿Qué harías naturalmente, si pudieras elegir varias estrategias?',
    opciones: [
      { texto: 'Sacar la foto del mueble armado y deducir el orden de los pasos', area: 'desarrollo' },
      { texto: 'Contar todas las piezas y agruparlas por tamaño, forma y tipo de tornillo', area: 'datos' },
      { texto: 'Probar armarlo con lo que tienes a mano y pedir ayuda si algo no encaja', area: 'soporte' },
      { texto: 'Preguntarte si el diseño permite que se arme mal y cómo evitarlo', area: 'ciber' },
    ],
  },
  {
    id: 2,
    situacion:
      'En una fiesta, alguien te cuenta un problema personal complicado. ¿Qué actitud(es) adoptarías con más de una opción válida?',
    opciones: [
      { texto: 'Imaginar en voz alta "¿y si armamos algo que lo resuelva?"', area: 'desarrollo' },
      { texto: 'Preguntar detalles y buscar patrones en su historia para entender la causa', area: 'datos' },
      { texto: 'Ofrecer un paso a paso práctico para que se sienta mejor hoy', area: 'soporte' },
      { texto: 'Advertir con tacto si hay riesgos que no está viendo', area: 'ciber' },
    ],
  },
  {
    id: 3,
    situacion:
      'Te toca organizar el cumpleaños de un amigo con presupuesto ajustado. ¿Cuáles estrategias usarías, si puedes elegir más de una?',
    opciones: [
      { texto: 'Crear una lista de invitados y una secuencia clara de actividades', area: 'desarrollo' },
      { texto: 'Comparar precios de dos o tres opciones y decidir con números', area: 'datos' },
      { texto: 'Resolver el problema más urgente primero (helado, mesa, música)', area: 'soporte' },
      { texto: 'Pensar quién podría arruinar la fiesta y cómo prevenirlo', area: 'ciber' },
    ],
  },
  {
    id: 4,
    situacion:
      'Ves una noticia impactante que empieza a circular en tus grupos. ¿Qué harías, si pudieras elegir más de una acción?',
    opciones: [
      { texto: 'Preguntarte "¿cómo funcionaría por dentro esta app que lo difunde?"', area: 'desarrollo' },
      { texto: 'Buscar cifras y datos que confirmen o refuten lo que dice', area: 'datos' },
      { texto: 'Explicarle a alguien con palabras simples por qué podría ser falso', area: 'soporte' },
      { texto: 'Identificar quién se beneficia si millones de personas creen esa noticia', area: 'ciber' },
    ],
  },
  {
    id: 5,
    situacion:
      'Un negocio de tu barrio tiene mucho potencial pero está desordenado. ¿En qué podrías ayudarle, si eliges más de una forma?',
    opciones: [
      { texto: 'Proponer una herramienta o sistema que automatice lo repetitivo', area: 'desarrollo' },
      { texto: 'Analizar sus ventas y descubrir qué producto es el verdadero héroe', area: 'datos' },
      { texto: 'Sentarte con el dueño y arreglar lo que hoy no funciona', area: 'soporte' },
      { texto: 'Preocuparte por cómo protege los datos de sus clientes', area: 'ciber' },
    ],
  },
];

export function calcularRecomendacion(
  respuestas: Record<number, AreaId[]>
): { areaGanadora: AreaId; secundaria: AreaId | null; puntajes: Record<AreaId, number> } {
  const puntajes: Record<AreaId, number> = { desarrollo: 0, datos: 0, soporte: 0, ciber: 0 };
  for (const opciones of Object.values(respuestas)) {
    for (const area of opciones) {
      puntajes[area] += 1;
    }
  }
  const orden = (Object.entries(puntajes) as [AreaId, number][]).sort((a, b) => b[1] - a[1]);
  return {
    areaGanadora: orden[0][0],
    secundaria: orden[1][1] > 0 && orden[1][1] === orden[0][1] ? orden[1][0] : orden[1][1] > 0 ? orden[1][0] : null,
    puntajes,
  };
}
