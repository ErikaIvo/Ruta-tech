export type AreaId = 'desarrollo' | 'datos' | 'soporte' | 'ciber';

export interface AreaInfo {
  id: AreaId;
  nombre: string;
  icono: string;
  color: string;
  bg: string;
  descripcion: string;
  lenguaje: string;
  porQueLenguaje: string;
  fraseMotivacional: string;
}

export interface Recurso {
  nombre: string;
  descripcion: string;
  url: string;
  etiqueta: string;
}

export interface ConceptoClave {
  termino: string;
  analogy: string;
  explicacion: string;
}

export interface RetoFase {
  pregunta: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
}

export interface Ejercicio {
  nivel: 0 | 1 | 2;
  titulo: string;
  enunciado: string;
  pista: string;
}

export interface Proyecto {
  titulo: string;
  descripcion: string;
  checklist: string[];
}

export interface AreaData {
  info: AreaInfo;
  recursos: Recurso[];
  conceptos: ConceptoClave[];
  retoAntiMemorizacion: RetoFase;
  ejercicios: Ejercicio[];
  proyectos: Proyecto[];
  generador: GeneradorPlantilla;
}

export interface GeneradorPlantilla {
  escenarios: string[];
  variables: string[];
  objetivos: string[];
  pistas: string[];
}

export interface DescomposicionReto {
  titulo: string;
  descripcion: string;
  bloquesEsperados: Record<string, string[]>;
}

export interface EvaluacionIA {
  bien: string[];
  afinar: string[];
  consejo: string;
  fraseMotivacional: string;
  fuente: 'ia-remota' | 'motor-local';
}
