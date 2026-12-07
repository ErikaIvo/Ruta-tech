import { AREA_DATA, AREAS, DESCOMPONER_RETOS, PREGUNTAS_TEST } from './data.js';
import { evaluarMotorLocal, evaluarConIA } from './evaluador.js';

const ICONOS = {
  code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  wrench: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  cross: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  bulb: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>',
  sparkle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
  bot: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 8V4"/><circle cx="12" cy="2.5" r="1.5"/><circle cx="8.5" cy="13" r="1"/><circle cx="15.5" cy="13" r="1"/><path d="M8 17h8"/></svg>',
  rocket: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  scissors: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
  refresh: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 0 0 4.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 0 1-15.357-2m15.357 2H15"/></svg>',
  external: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  quote: '<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .99-1 1.5v1c0 .61.45 1.5 1.5 1.5zM19.5 21c.5 0 1.5-.45 1.5-1.5v-1c0-.51-.5-1.5-2-1.5s-2-1-2-2v-1c0-1 0-1 1-1 1.25 0 2-.75 2-2V4.972C20 3.75 19.25 3 18 3h-4c-1.25 0-2 .757-2 2v8c0 7 4 8 7.5 8z"/></svg>',
};

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function esc(text) {
  const div = document.createElement('div');
  div.textContent = String(text);
  return div.innerHTML;
}

/* ==================== Estado global ==================== */
const state = {
  seccion: 'test',
  areaActiva: 'desarrollo',
  test: { paso: 0, respuestas: {}, terminado: false },
  metodo: { fase: 1, opcionFase2: null, ejercicioIdx: 0, pistaVisible: false, retoGenerado: null },
  descomp: { retoIdx: 0, evaluado: false },
  proyectos: { proyectoIdx: 0, checks: {}, evaluacion: null, cargando: false, error: null },
  apiKey: localStorage.getItem('rutatech-api-key') || '',
  proveedor: localStorage.getItem('rutatech-proveedor') || 'openai',
};

/* ==================== Navegación ==================== */
const SECCIONES = [
  { id: 'test', etiqueta: 'Buscador de Camino' },
  { id: 'rutas', etiqueta: 'Rutas de Aprendizaje' },
  { id: 'metodo', etiqueta: 'Método 3 Fases' },
  { id: 'descomposicion', etiqueta: 'Divide y Vencerás' },
  { id: 'proyectos', etiqueta: 'Proyectos + Mentor IA' },
];

function cambiarSeccion(id) {
  state.seccion = id;
  document.querySelectorAll('.section').forEach((s) => s.classList.add('hidden'));
  document.getElementById(`section-${id}`).classList.remove('hidden');
  document.querySelectorAll('.nav-link').forEach((b) => b.classList.toggle('active', b.dataset.section === id));
  document.getElementById('nav-mobile').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

/* ==================== Render principal ==================== */
function render() {
  const { seccion } = state;
  if (seccion === 'test') renderTest();
  if (seccion === 'rutas') { renderTabs('tabs-rutas'); renderRutas(); }
  if (seccion === 'metodo') { renderTabs('tabs-metodo'); renderMetodo(); }
  if (seccion === 'descomposicion') renderDescomposicion();
  if (seccion === 'proyectos') { renderTabs('tabs-proyectos'); renderProyectos(); }
  actualizarBotonApi();
}

function renderTabs(containerId) {
  const cont = document.getElementById(containerId);
  cont.innerHTML = AREAS.map((id) => {
    const info = AREA_DATA[id].info;
    const activa = state.areaActiva === id;
    return `<button class="area-tab ${activa ? `active text-${id}` : ''}" data-area="${id}">${ICONOS[info.icono]} ${esc(info.nombre)}</button>`;
  }).join('');
  cont.querySelectorAll('.area-tab').forEach((b) =>
    b.addEventListener('click', () => { state.areaActiva = b.dataset.area; render(); })
  );
}

/* ==================== Test vocacional ==================== */
function calcularRecomendacion() {
  const puntajes = { desarrollo: 0, datos: 0, soporte: 0, ciber: 0 };
  for (const [idStr, textos] of Object.entries(state.test.respuestas)) {
    const preg = PREGUNTAS_TEST.find((p) => p.id === Number(idStr));
    if (!preg) continue;
    for (const texto of textos) {
      const op = preg.opciones.find((o) => o.texto === texto);
      if (op) puntajes[op.area] += 1;
    }
  }
  const orden = Object.entries(puntajes).sort((a, b) => b[1] - a[1]);
  return { areaGanadora: orden[0][0], puntajes };
}

function renderTest() {
  const cont = document.getElementById('test-container');
  const t = state.test;

  if (t.terminado) {
    const { areaGanadora, puntajes } = calcularRecomendacion();
    const info = AREA_DATA[areaGanadora].info;
    const total = Object.values(puntajes).reduce((a, b) => a + b, 0) || 1;
    cont.innerHTML = `
      <div class="card">
        <div class="result-head">${ICONOS.check} Test completado</div>
        <h2 class="result-title">Tu camino ideal: ${esc(info.nombre)}</h2>
        <p class="card-sub" style="margin-bottom:0">${esc(info.descripcion)}</p>
        <div class="lenguaje-box banner-${areaGanadora}">
          <h3>${ICONOS.sparkle} Mejor lenguaje para empezar</h3>
          <p class="lenguaje-nombre text-${areaGanadora}">${esc(info.lenguaje)}</p>
          <p>${esc(info.porQueLenguaje)}</p>
        </div>
        <h4 style="margin:1.5rem 0 0.75rem">Tu perfil por área</h4>
        ${AREAS.map((id) => {
          const pct = Math.round((puntajes[id] / total) * 100);
          const colores = { desarrollo: '#6366f1', datos: '#10b981', soporte: '#f59e0b', ciber: '#f43f5e' };
          return `<div class="perfil-row">
            <span class="perfil-label">${esc(AREA_DATA[id].info.nombre)}</span>
            <div class="perfil-track"><div class="perfil-fill" style="width:${pct}%;background:${colores[id]}"></div></div>
            <span class="perfil-pct">${pct}%</span>
          </div>`;
        }).join('')}
        <div class="result-actions">
          <button class="btn btn-primary" id="btn-ir-ruta">Ver mi ruta de aprendizaje ${ICONOS.arrow}</button>
          <button class="btn btn-outline" id="btn-repetir-test">${ICONOS.refresh} Repetir el test</button>
        </div>
      </div>`;
    document.getElementById('btn-ir-ruta').addEventListener('click', () => {
      state.areaActiva = areaGanadora;
      cambiarSeccion('rutas');
    });
    document.getElementById('btn-repetir-test').addEventListener('click', () => {
      state.test = { paso: 0, respuestas: {}, terminado: false };
      render();
    });
    return;
  }

  const preg = PREGUNTAS_TEST[t.paso];
  const seleccionadas = t.respuestas[preg.id] || [];
  const puedeAvanzar = seleccionadas.length >= 2;

  cont.innerHTML = `
    <div class="card" style="max-width:48rem;margin:0 auto">
      <div class="row" style="gap:0.5rem;margin-bottom:1rem">
        ${ICONOS.sparkle.replace('16" height="16', '20" height="20').replace('<path d="M12 3l1.9', '<path fill="none" d="M12 3l1.9')}
        <h2 style="margin:0;font-size:1.25rem;font-weight:700">Buscador de Camino</h2>
      </div>
      <div class="progress-track">
        ${PREGUNTAS_TEST.map((p, i) => `<div class="progress-bar ${i < t.paso ? 'done' : i === t.paso ? 'current' : ''}"></div>`).join('')}
      </div>
      <p class="q-counter">Pregunta ${t.paso + 1} de ${PREGUNTAS_TEST.length}</p>
      <h3 class="q-text">${esc(preg.situacion)}</h3>
      <p class="q-help">Selecciona al menos 2 opciones que te representen (pueden ser varias).</p>
      ${preg.opciones.map((op,1) => {
        const activa = seleccionadas.includes(op.texto);
        return `<button class="opcion ${activa ? 'selected' : ''}" data-texto="${i}">
          <span class="opcion-check"></span><span>${esc(op.texto)}</span>
        </button>`;
      }).join('')}
      <div class="test-actions">
        <button class="btn btn-ghost" id="btn-test-prev" ${t.paso === 0 ? 'disabled' : ''}>Anterior</button>
        <button class="btn btn-primary" id="btn-test-next" ${puedeAvanzar ? '' : 'disabled'}>
          ${t.paso + 1 === PREGUNTAS_TEST.length ? 'Ver mi resultado' : 'Siguiente'} ${ICONOS.arrow}
        </button>
      </div>
    </div>`;

  cont.querySelectorAll('.opcion').forEach((b) =>
    b.addEventListener('click', () => {
      const indice = Number(b.dataset.index); 
      const texto = preg.opciones[indice].texto;
      const actuales = state.test.respuestas[preg.id] || [];
      state.test.respuestas[preg.id] = actuales.includes(texto)
        ? actuales.filter((x) => x !== texto)
        : [...actuales, texto];
      render();
    })
  );
  cont.querySelector('#btn-test-prev').addEventListener('click', () => { state.test.paso = Math.max(0, t.paso - 1); render(); });
  cont.querySelector('#btn-test-next').addEventListener('click', () => {
    if (t.paso + 1 < PREGUNTAS_TEST.length) { state.test.paso = t.paso + 1; render(); }
    else { state.test.terminado = true; render(); }
  });
}

/* ==================== Rutas ==================== */
function renderRutas() {
  const cont = document.getElementById('contenido-rutas');
  const data = AREA_DATA[state.areaActiva];
  cont.innerHTML = `
    <div class="banner banner-${state.areaActiva}">
      <div class="banner-head"><span class="text-${state.areaActiva}">${ICONOS[data.info.icono]}</span><h2>Ruta: ${esc(data.info.nombre)}</h2></div>
      <div class="banner-quote">${ICONOS.quote}<p>${esc(data.info.fraseMotivacional)}</p></div>
      <p class="banner-desc">${esc(data.info.descripcion)}</p>
    </div>
    <div class="card">
      <h3 class="card-title">Recursos 100% gratuitos</h3>
      <p class="card-sub">Curados para empezar sin pagar un centavo. Todos en español o con subtítulos.</p>
      <div class="recurso-grid">
        ${data.recursos.map((r) => `
          <a class="recurso" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
            <div class="recurso-top"><span class="etiqueta-gratis">${esc(r.etiqueta)}</span><span style="color:#94a3b8">${ICONOS.external}</span></div>
            <h4>${esc(r.nombre)}</h4><p>${esc(r.descripcion)}</p>
          </a>`).join('')}
      </div>
    </div>
    <div class="card">
      <h3 class="card-title">Plan sugerido paso a paso</h3>
      <ol class="plan-list">
        ${[
          `Empieza por "${data.recursos[0].nombre}" para tener la base práctica.`,
          'Refuerza la teoría con la Fase 1 del Método RutaTech (sección "Método 3 Fases").',
          'Practica con los ejercicios de Nivel 0 y 1 hasta que se sientan fáciles.',
          'Salta a los retos del Generador Infinito cuando domines el Nivel 2.',
          'Construye uno de los Proyectos desde Cero y evalúalo con el Mentor IA.',
        ].map((paso, i) => `<li><span class="plan-num">${i + 1}</span><span>${esc(paso)}</span></li>`).join('')}
      </ol>
    </div>
    <div class="center">
      <button class="btn btn-outline" id="btn-reto-rapido">${ICONOS.sparkle} Dame un reto rápido de ${esc(data.info.nombre)}</button>
    </div>
    <div id="reto-rapido-caja"></div>`;
  cont.querySelector('#btn-reto-rapido').addEventListener('click', () => {
    const g = data.generador;
    const v1 = pick(g.variables);
    let v2 = pick(g.variables);
    if (v2 === v1) v2 = g.variables[(g.variables.indexOf(v1) + 1) % g.variables.length];
    const caja = cont.querySelector('#reto-rapido-caja');
    caja.innerHTML = `
      <div class="card" style="border-color:#c7d2fe">
        <h3 class="card-title" style="font-size:1.1rem">Reto rápido del día</h3>
        <p style="color:#1e293b;margin:0 0 1rem">Caso: en ${esc(pick(g.escenarios))} trabajas con ${esc(v1)} y ${esc(v2)}. Objetivo: ${esc(pick(g.objetivos))}.</p>
        <button class="pista-btn" style="color:var(--amber-dark);text-decoration:underline;font-size:0.9rem">Dame una pista</button>
        <div class="pista-caja hidden"><p><strong>Pista: </strong>${esc(pick(g.pistas))}</p></div>
      </div>`;
    const btn = caja.querySelector('.pista-btn');
    btn.addEventListener('click', () => {
      const cajaPista = caja.querySelector('.pista-caja');
      cajaPista.classList.toggle('hidden');
      btn.textContent = cajaPista.classList.contains('hidden') ? 'Dame una pista' : 'Ocultar pista';
    });
  });
}

/* ==================== Método 3 Fases ==================== */
function generarReto() {
  const g = AREA_DATA[state.areaActiva].generador;
  const v1 = pick(g.variables);
  let v2 = pick(g.variables);
  if (v2 === v1) v2 = g.variables[(g.variables.indexOf(v1) + 1) % g.variables.length];
  return { enunciado: `Imagina ${pick(g.escenarios)}. Necesitas trabajar con ${v1} y ${v2}. Tu tarea: ${pick(g.objetivos)}.`, pista: pick(g.pistas) };
}

function renderMetodo() {
  const cont = document.getElementById('contenido-metodo');
  const data = AREA_DATA[state.areaActiva];
  const m = state.metodo;
  if (!m.retoGenerado) m.retoGenerado = generarReto();
  const reto = data.retoAntiMemorizacion;
  const ejercicio = data.ejercicios[m.ejercicioIdx];
  const fases = [[1, 'Concepto Clave'], [2, 'Reto Anti-Memorización'], [3, 'Práctica Progresiva']];
  const niveles = { 0: ['Nivel 0: Lógica pura', 'nivel-0'], 1: ['Nivel 1: Pseudocódigo guiado', 'nivel-1'], 2: ['Nivel 2: Código real', 'nivel-2'] };

  cont.innerHTML = `
    <div class="banner banner-${state.areaActiva}">
      <div class="banner-head"><span class="text-${state.areaActiva}">${ICONOS[data.info.icono]}</span><h2>Método RutaTech: 3 Fases</h2></div>
      <div class="banner-quote">${ICONOS.quote}<p>${esc(data.info.fraseMotivacional)}</p></div>
    </div>
    <div class="row" style="margin-bottom:1.5rem">
      ${fases.map(([n, tit]) => `<button class="area-tab ${m.fase === n ? 'active text-desarrollo' : ''}" data-fase="${n}" style="flex:1;justify-content:center">Fase ${n}: ${tit}</button>`).join('')}
    </div>
    ${m.fase === 1 ? `
      <div class="card">
        <h3 class="card-title">Fase 1: Concepto Clave</h3>
        <p class="card-sub">Antes de escribir una línea de código, entendemos las ideas con ejemplos de la vida real.</p>
        <div class="concepto-grid">
          ${data.conceptos.map((c) => `
            <div class="concepto">
              <div class="concepto-head">${ICONOS.bulb}<h4>${esc(c.termino)}</h4></div>
              <p class="concepto-analogia"><strong>Analogía: </strong>${esc(c.analogy)}</p>
              <p class="concepto-exp">${esc(c.explicacion)}</p>
            </div>`).join('')}
        </div>
        <button class="btn btn-primary mt-3" data-ir-fase="2">Ya entiendo los conceptos, ir al reto ${ICONOS.arrow}</button>
      </div>` : ''}
    ${m.fase === 2 ? `
      <div class="card">
        <h3 class="card-title">Fase 2: Reto Anti-Memorización</h3>
        <p class="card-sub">No basta con recordar: demuestra que entiendes con un caso que no viene en el libro.</p>
        <div class="reto-caja">
          <p class="reto-pregunta">${esc(reto.pregunta)}</p>
          ${reto.opciones.map((op, i) => {
            let cls = 'reto-opcion';
            if (m.opcionFase2 !== null) {
              if (i === reto.correcta) cls += ' correcta';
              else if (i === m.opcionFase2) cls += ' incorrecta';
            }
            return `<button class="${cls}" data-op="${i}" ${m.opcionFase2 !== null ? 'disabled' : ''}>${esc(op)}</button>`;
          }).join('')}
          ${m.opcionFase2 !== null ? `
            <div class="reto-feedback ${m.opcionFase2 === reto.correcta ? 'correcta' : 'incorrecta'}">
              <strong>${m.opcionFase2 === reto.correcta ? 'Correcto: piensas como alguien de esta área.' : 'Casi. Lee de nuevo con calma:'}</strong>
              <p>${esc(reto.explicacion)}</p>
              <button class="btn btn-success" data-ir-fase="3">Continuar a la práctica ${ICONOS.arrow}</button>
            </div>` : ''}
        </div>
      </div>` : ''}
    ${m.fase === 3 ? `
      <div class="card">
        <div class="fase3-head">
          <h3 class="card-title" style="margin:0">Fase 3: Práctica Progresiva</h3>
          <span style="font-size:0.875rem;color:var(--muted)">Ejercicio ${m.ejercicioIdx + 1} de ${data.ejercicios.length}</span>
        </div>
        <div class="ejercicio">
          <div class="ejercicio-head">
            <span class="nivel-tag ${niveles[ejercicio.nivel][1]}">${niveles[ejercicio.nivel][0]}</span>
            <h4>${esc(ejercicio.titulo)}</h4>
          </div>
          <p style="color:#334155;margin:0 0 1rem">${esc(ejercicio.enunciado)}</p>
          <button class="btn btn-amber btn-sm" id="btn-pista-ej">${ICONOS.bulb} Dame una pista</button>
          <div class="pista-caja ${m.pistaVisible ? '' : 'hidden'}"><p><strong>Pista: </strong>${esc(ejercicio.pista)}</p></div>
        </div>
        <div class="nav-ejercicios">
          <button class="btn btn-ghost btn-sm" id="btn-ej-prev">Anterior</button>
          <button class="btn btn-ghost btn-sm" id="btn-ej-next">Siguiente</button>
        </div>
      </div>
      <div class="generador">
        <div class="generador-head">${ICONOS.sparkle}<h3>Generador Infinito de Retos</h3></div>
        <p style="color:var(--muted);margin:0 0 1rem">Combina escenarios y variables al azar para que nunca dejes de practicar.</p>
        <div class="generador-caja"><p>${esc(m.retoGenerado.enunciado)}</p></div>
        <div class="generador-actions">
          <button class="btn btn-primary" id="btn-nuevo-reto">${ICONOS.refresh} Generar Nuevo Reto</button>
          <button class="btn btn-amber" id="btn-pista-reto">${ICONOS.bulb} ${m.pistaVisible ? 'Ocultar pista' : 'Dame una pista'}</button>
        </div>
        <div class="pista-caja ${m.pistaVisible ? '' : 'hidden'}"><p><strong>Pista: </strong>${esc(m.retoGenerado.pista)}</p></div>
      </div>` : ''}
  `;

  cont.querySelectorAll('[data-fase]').forEach((b) => b.addEventListener('click', () => { m.fase = Number(b.dataset.fase); m.opcionFase2 = null; render(); }));
  cont.querySelectorAll('[data-ir-fase]').forEach((b) => b.addEventListener('click', () => { m.fase = Number(b.dataset.irFase); render(); }));
  cont.querySelectorAll('.reto-opcion').forEach((b) => b.addEventListener('click', () => { m.opcionFase2 = Number(b.dataset.op); render(); }));
  const btnPistaEj = cont.querySelector('#btn-pista-ej');
  if (btnPistaEj) btnPistaEj.addEventListener('click', () => { m.pistaVisible = !m.pistaVisible; render(); });
  cont.querySelector('#btn-ej-prev').addEventListener('click', () => { m.ejercicioIdx = (m.ejercicioIdx - 1 + data.ejercicios.length) % data.ejercicios.length; m.pistaVisible = false; render(); });
  cont.querySelector('#btn-ej-next').addEventListener('click', () => { m.ejercicioIdx = (m.ejercicioIdx + 1) % data.ejercicios.length; m.pistaVisible = false; render(); });
  cont.querySelector('#btn-nuevo-reto').addEventListener('click', () => { m.retoGenerado = generarReto(); m.pistaVisible = false; render(); });
  const btnPistaReto = cont.querySelector('#btn-pista-reto');
  btnPistaReto.addEventListener('click', () => { m.pistaVisible = !m.pistaVisible; render(); });
}

/* ==================== Descomposición ==================== */
const COLORES_BLOQUES = {
  entradas: ['Entradas', 'bloque-entradas'],
  procesos: ['Procesos', 'bloque-procesos'],
  validaciones: ['Validaciones', 'bloque-validaciones'],
  salidas: ['Salidas', 'bloque-salidas'],
};

function renderDescomposicion() {
  const cont = document.getElementById('contenido-descomposicion');
  const d = state.descomp;
  const reto = DESCOMPONER_RETOS[d.retoIdx];
  cont.innerHTML = `
    <div class="card" style="max-width:56rem;margin:0 auto">
      <div class="banner-head" style="color:var(--indigo)">${ICONOS.scissors}<h2 style="font-size:1.25rem;margin:0">Entrenador de Descomposición</h2></div>
      <p style="color:var(--muted);margin:0 0 1.5rem">"Divide y vencerás": todo problema grande se rompe en piezas pequeñas. Antes de programar, escribe cómo dividirías este desafío. El sistema evalúa si cubriste los 4 bloques clave: <strong style="color:var(--text)">entradas, procesos, validaciones y salidas</strong>.</p>
      <div class="progress-track">
        ${DESCOMPONER_RETOS.map((r, i) => `<div class="progress-bar ${i === d.retoIdx ? 'current' : i < d.retoIdx ? 'done' : ''}"></div>`).join('')}
      </div>
      <div class="reto-caja" style="margin-bottom:1rem">
        <h3 style="margin:0 0 0.5rem;font-size:1.1rem">${esc(reto.titulo)}</h3>
        <p style="margin:0;color:#334155">${esc(reto.descripcion)}</p>
      </div>
      <textarea class="textarea" id="textarea-descomp" rows="8" placeholder="Escribe aquí cómo dividirías el problema. Por ejemplo:&#10;- Entradas: ...&#10;- Procesos: ...&#10;- Validaciones: ...&#10;- Salidas: ...">${esc(d.textoGuardado || '')}</textarea>
      <div class="proyecto-actions">
        <button class="btn btn-primary" id="btn-evaluar-descomp" ${esc((d.textoGuardado || '').trim()).length < 20 ? 'disabled' : ''}>${ICONOS.scissors} Evaluar mi descomposición</button>
        <div class="row">
          <button class="btn btn-ghost" id="btn-desc-prev">Anterior</button>
          <button class="btn btn-ghost" id="btn-desc-next">Otro reto</button>
        </div>
      </div>
    </div>
    <div id="resultado-descomp" style="max-width:56rem;margin:1.5rem auto 0"></div>`;

  const textarea = cont.querySelector('#textarea-descomp');
  textarea.addEventListener('input', () => { d.textoGuardado = textarea.value; d.evaluado = false; cont.querySelector('#btn-evaluar-descomp').disabled = textarea.value.trim().length < 20; document.getElementById('resultado-descomp').innerHTML = ''; });
  cont.querySelector('#btn-evaluar-descomp').addEventListener('click', () => { d.evaluado = true; mostrarResultadoDescomp(); });
  cont.querySelector('#btn-desc-prev').addEventListener('click', () => { d.retoIdx = (d.retoIdx - 1 + DESCOMPONER_RETOS.length) % DESCOMPONER_RETOS.length; d.evaluado = false; render(); });
  cont.querySelector('#btn-desc-next').addEventListener('click', () => { d.retoIdx = (d.retoIdx + 1) % DESCOMPONER_RETOS.length; d.evaluado = false; render(); });

  if (d.evaluado && d.textoGuardado) mostrarResultadoDescomp();
}

function mostrarResultadoDescomp() {
  const d = state.descomp;
  const reto = DESCOMPONER_RETOS[d.retoIdx];
  const texto = (d.textoGuardado || '').toLowerCase();
  const caja = document.getElementById('resultado-descomp');
  const cobertura = Object.keys(COLORES_BLOQUES).map((bloque) => {
    const palabras = reto.bloquesEsperados[bloque];
    const matched = palabras.filter((p) => texto.includes(p.toLowerCase().split(' ')[0]) || texto.includes(p.split(' ').slice(0, 2).join(' ').toLowerCase()));
    return { bloque, matched: matched.length, total: palabras.length, cubierto: matched.length > 0, palabras };
  });
  const cubiertos = cobertura.filter((c) => c.cubierto).length;

  caja.innerHTML = `
    <div class="card">
      <h3 class="card-title" style="font-size:1.1rem">Resultado: ${cubiertos} de 4 bloques clave</h3>
      <p class="card-sub">Tu respuesta menciona ideas de estos bloques. Cuanto más cubras, más cerca estás de pensar como quien diseña sistemas reales.</p>
      ${cobertura.map(({ bloque, matched, total, cubierto, palabras }) => {
        const [label, cls] = COLORES_BLOQUES[bloque];
        return `<div class="bloque ${cls}">
          <div class="bloque-head">${cubierto ? ICONOS.check : ICONOS.cross} ${label}<span class="count">${matched}/${total} ideas clave detectadas</span></div>
          <div class="bloque-tags">
            ${palabras.map((p) => `<span class="bloque-tag ${texto.includes(p.toLowerCase().split(' ')[0]) ? 'mencionada' : ''}">${esc(p)}</span>`).join('')}
          </div>
        </div>`;
      }).join('')}
      ${cubiertos < 4 ? `
        <div class="consejo-caja"><p><strong>Consejo: </strong>intenta responder siempre con las 4 preguntas: ¿qué datos entran? ¿qué se hace con ellos? ¿qué puede salir mal y hay que validar? ¿qué debe recibir el usuario al final?</p></div>` : ''}
    </div>`;
}

/* ==================== Proyectos + Mentor IA ==================== */
function renderProyectos() {
  const cont = document.getElementById('contenido-proyectos');
  const data = AREA_DATA[state.areaActiva];
  const p = state.proyectos;
  const proyecto = data.proyectos[p.proyectoIdx];
  const checks = proyecto.checklist.map((c) => ({ item: c, done: Boolean(p.checks[`${p.proyectoIdx}-${c}`]) }));
  const completados = checks.filter((c) => c.done).length;

  cont.innerHTML = `
    <div class="card" style="max-width:56rem;margin:0 auto">
      <div class="banner-head" style="color:var(--indigo)">${ICONOS.rocket}<h2 style="font-size:1.25rem;margin:0">Proyectos desde Cero</h2></div>
      <div class="progress-track">
        ${data.proyectos.map((_, i) => `<div class="progress-bar ${i === p.proyectoIdx ? 'current' : ''}"></div>`).join('')}
      </div>
      <div class="proyecto-caja">
        <div class="proyecto-top">
          <h3>${esc(proyecto.titulo)}</h3>
          <span class="count">${completados}/${checks.length} requisitos cumplidos</span>
        </div>
        <p style="color:#334155;margin:0 0 1rem">${esc(proyecto.descripcion)}</p>
        <div class="checklist">
          ${checks.map(({ item, done }) => `
            <button class="${done ? 'done' : ''}" data-check="${esc(item)}">
              <span class="check-box"></span><span>${esc(item)}</span>
            </button>`).join('')}
        </div>
      </div>
      <textarea class="textarea mono" id="textarea-solucion" rows="10" placeholder="Escribe aquí tu solución, avance o el código que llevas hasta ahora...">${esc(p.solucionGuardada || '')}</textarea>
      <div class="proyecto-actions">
        <button class="btn btn-primary" id="btn-evaluar" ${(p.solucionGuardada || '').trim().length < 20 ? 'disabled' : ''}>
          ${p.cargando ? 'Evaluando...' : `${ICONOS.sparkle} Evaluar con Mentor IA`}
        </button>
        <div class="row">
          <button class="btn btn-ghost" id="btn-proy-prev">Anterior</button>
          <button class="btn btn-ghost" id="btn-proy-next">Otro proyecto</button>
        </div>
      </div>
      ${!state.apiKey ? `<p class="modo-nota">Modo híbrido activo: sin API key se usa el Motor Evaluador Inteligente local (funciona sin internet y nunca comparte tu texto). Puedes conectar OpenAI o Gemini con el botón "API Key (Opcional)" del encabezado.</p>` : ''}
      ${p.error ? `<div class="error-caja"><p>${esc(p.error)}</p></div>` : ''}
    </div>
    <div id="resultado-evaluacion" style="max-width:56rem;margin:1.5rem auto 0"></div>`;

  const textarea = cont.querySelector('#textarea-solucion');
  textarea.addEventListener('input', () => {
    p.solucionGuardada = textarea.value;
    p.evaluacion = null;
    p.error = null;
    cont.querySelector('#btn-evaluar').disabled = textarea.value.trim().length < 20;
    document.getElementById('resultado-evaluacion').innerHTML = '';
  });
  cont.querySelectorAll('[data-check]').forEach((b) => b.addEventListener('click', () => {
    const key = `${p.proyectoIdx}-${b.dataset.check}`;
    p.checks[key] = !p.checks[key];
    render();
  }));
  cont.querySelector('#btn-proy-prev').addEventListener('click', () => { p.proyectoIdx = (p.proyectoIdx - 1 + data.proyectos.length) % data.proyectos.length; p.evaluacion = null; p.error = null; render(); });
  cont.querySelector('#btn-proy-next').addEventListener('click', () => { p.proyectoIdx = (p.proyectoIdx + 1) % data.proyectos.length; p.evaluacion = null; p.error = null; render(); });
  cont.querySelector('#btn-evaluar').addEventListener('click', evaluarProyecto);

  if (p.evaluacion) mostrarEvaluacion(p.evaluacion);
}

async function evaluarProyecto() {
  const p = state.proyectos;
  const data = AREA_DATA[state.areaActiva];
  const proyecto = data.proyectos[p.proyectoIdx];
  const solucion = (p.solucionGuardada || '').trim();
  if (solucion.length < 20) return;
  p.cargando = true;
  p.error = null;
  render();
  try {
    if (state.apiKey.trim()) {
      p.evaluacion = await evaluarConIA(solucion, state.areaActiva, proyecto.checklist, state.apiKey.trim(), state.proveedor);
    } else {
      await new Promise((r) => setTimeout(r, 600));
      p.evaluacion = evaluarMotorLocal(solucion, state.areaActiva, proyecto.checklist);
    }
  } catch (e) {
    p.error = `La IA remota no respondió (${e.message}). Se usó el motor local en su lugar.`;
    p.evaluacion = evaluarMotorLocal(solucion, state.areaActiva, proyecto.checklist);
  } finally {
    p.cargando = false;
    render();
  }
}

function mostrarEvaluacion(ev) {
  const caja = document.getElementById('resultado-evaluacion');
  caja.innerHTML = `
    <div class="evaluacion">
      <div class="evaluacion-head">${ICONOS.bot}<h3>Retroalimentación del Mentor</h3></div>
      <p class="evaluacion-fuente">${ev.fuente === 'ia-remota' ? 'Generado con IA remota (tu API key)' : 'Generado por el Motor Evaluador Inteligente local'}</p>
      <div class="eval-grid">
        <div class="eval-box eval-bien">
          <h4>1) Lo que hiciste bien</h4>
          <ul>
            ${ev.bien.length === 0 ? '<li>Aún no detecto fortalezas claras. Revisa la Fase 1 y vuelve a intentarlo.</li>' : ''}
            ${ev.bien.map((b) => `<li>${ICONOS.check}<span>${esc(b)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="eval-box eval-afinar">
          <h4>2) Qué falta afinar</h4>
          <ul>
            ${ev.afinar.length === 0 ? '<li>¡Nada pendiente! Solución muy sólida.</li>' : ''}
            ${ev.afinar.map((a) => `<li><span style="flex-shrink:0">□</span><span>${esc(a)}</span></li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="eval-consejo"><h4>3) Consejo de mejora</h4><p>${esc(ev.consejo)}</p></div>
      <div class="eval-frase"><p>${esc(ev.fraseMotivacional)}</p></div>
    </div>`;
}

/* ==================== API Key modal ==================== */
function actualizarBotonApi() {
  document.getElementById('btn-api').classList.toggle('conectada', Boolean(state.apiKey));
}

function initModalApi() {
  const modal = document.getElementById('modal-api');
  const input = document.getElementById('input-apikey');
  const abrir = () => {
    input.value = state.apiKey;
    document.querySelectorAll('.provider-btn').forEach((b) => b.classList.toggle('active', b.dataset.provider === state.proveedor));
    input.placeholder = state.proveedor === 'openai' ? 'sk-...' : 'AIza...';
    modal.classList.remove('hidden');
  };
  document.getElementById('btn-api').addEventListener('click', abrir);
  document.getElementById('modal-api-close').addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
  document.querySelectorAll('.provider-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.provider-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    input.placeholder = b.dataset.provider === 'openai' ? 'sk-...' : 'AIza...';
  }));
  document.getElementById('btn-api-borrar').addEventListener('click', () => {
    state.apiKey = '';
    localStorage.removeItem('rutatech-api-key');
    modal.classList.add('hidden');
    actualizarBotonApi();
  });
  document.getElementById('btn-api-guardar').addEventListener('click', () => {
    const valor = input.value.trim();
    state.apiKey = valor;
    state.proveedor = document.querySelector('.provider-btn.active').dataset.provider;
    if (valor) localStorage.setItem('rutatech-api-key', valor);
    else localStorage.removeItem('rutatech-api-key');
    localStorage.setItem('rutatech-proveedor', state.proveedor);
    modal.classList.add('hidden');
    actualizarBotonApi();
  });
}

/* ==================== Init ==================== */
function init() {
  const navMobile = document.getElementById('nav-mobile');
  navMobile.innerHTML = SECCIONES.map((s) => `<button class="nav-link" data-section="${s.id}">${s.etiqueta}</button>`).join('');
  document.querySelectorAll('[data-section]').forEach((b) => b.addEventListener('click', () => cambiarSeccion(b.dataset.section)));
  document.getElementById('btn-menu').addEventListener('click', () => navMobile.classList.toggle('hidden'));
  document.getElementById('brand-home').addEventListener('click', (e) => { e.preventDefault(); cambiarSeccion('test'); });
  initModalApi();
  render();
}

init();
