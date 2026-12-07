# Project memory

## Product intent & audience

- **RutaTech**: app web educativa, interactiva y motivadora (en español) para guiar a principiantes desde lógica pura hasta proyectos reales.
- 5 módulos: (1) test vocacional multi-selección (5 preguntas de situaciones cotidianas, ≥2 opciones por pregunta, recomienda área + lenguaje inicial con justificación), (2) rutas de aprendizaje por 4 áreas (Desarrollo, Ciencia de Datos, Soporte, Ciberseguridad) con recursos 100% gratuitos y etiqueta "Gratis" verde, (3) método de 3 fases (Concepto con analogías → reto anti-memorización tipo trampa → 6 ejercicios graduales Nivel 0 lógica pura en español → Nivel 1 pseudocódigo → Nivel 2 código real, con pistas y generador infinito de retos que combina escenarios/variables), (4) entrenador de descomposición "Divide y Vencerás" (retos empresariales; evalúa cobertura de entradas/procesos/validaciones/salidas), (5) proyectos por área con checklist + evaluador híbrido "Evaluar con Mentor IA" (motor local por defecto: bien hecho / por afinar / consejo + frase motivacional; OpenAI o Gemini opcional vía botón discreto en header "API Key (Opcional)"; fallback automático al motor local).
- Retos de descomposición implementados: turnos de hospital, detector de fraudes, sistema de delivery, biblioteca.

## Brand personality & voice

- Mentor cercano, motivador y pedagógico; todo el contenido y UI en español.
- Enfatiza comprensión real sobre memorización ("anti-memorización").

## Visual design & UX direction

- Paleta definida: fondo #F8FAFC, tarjetas blancas con bordes sutiles, texto #0F172A, acentos índigo #4F46E5, esmeralda #10B981, ámbar #F59E0B.
- Mobile-first, 100% responsivo, con menú móvil.
- Navegación por pestañas; frases motivacionales destacadas al inicio de cada ruta; barras de porcentaje para resultados del test.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react; todo autocontenido, sin paquetes extra, sin errores de compilación.
- Evaluación de Mentor IA híbrida: motor local determinista (heurísticas) como default; API remota solo si el usuario aporta key; fallback a local si falla.
- Tipado de mapas de iconos cuidado para pasar typecheck.
- Título del documento en español.
- Respeta instrucciones globales de `.bolt/prompt` (alias `@/`, estética no genérica, lucide-react para iconos).

## Open questions & assumptions

- Se asume que el generador infinito de retos usa combinación aleatoria de plantillas de escenarios/variables (sin backend).
- La calidad del evaluador local depende de heurísticas de palabras clave; podría requerir refinamiento según feedback.
- No se ha definido persistencia (progreso del usuario, API key guardada) — actualmente en memoria/estado de sesión.