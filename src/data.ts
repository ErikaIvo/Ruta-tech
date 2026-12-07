import type { AreaData, AreaId, DescomposicionReto, GeneradorPlantilla } from './types';
export const AREAS: AreaId[] = ['desarrollo', 'datos', 'soporte', 'ciber'];

export const AREA_DATA: Record<AreaId, AreaData> = {
  desarrollo: {
    info: {
      id: 'desarrollo',
      nombre: 'Desarrollo de Software',
      icono: 'Code2',
      color: 'text-indigo-600',
      bg: 'bg-indigo-50 border-indigo-100',
      descripcion:
        'Construyes aplicaciones, páginas web y sistemas: programas que la gente usa todos los días.',
      lenguaje: 'Python o JavaScript',
      porQueLenguaje:
        'Python lee casi como español y te deja entender la lógica sin pelear con la sintaxis; JavaScript te permite ver resultados en el navegador de inmediato, lo que mantiene alta la motivación.',
      fraseMotivacional:
        'Cada aplicación que admiras empezó como una línea de código escrita por alguien que un día no sabía programar. La tuya está por empezar.',
    },
    recursos: [
      {
        nombre: 'freeCodeCamp',
        descripcion: 'Cursos interactivos de HTML, CSS, JavaScript y Python con certificados gratuitos.',
        url: 'https://www.freecodecamp.org/espanol/',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'CS50 de Harvard',
        descripcion: 'El curso de introducción a la computación más famoso del mundo, en español vía subtítulos.',
        url: 'https://cs50.harvard.edu/x/',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'MDN Web Docs',
        descripcion: 'La enciclopedia oficial de la web: HTML, CSS y JavaScript explicados con ejemplos.',
        url: 'https://developer.mozilla.org/es/',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'The Odin Project',
        descripcion: 'Currículo completo de desarrollo web full-stack, 100% gratuito y basado en proyectos.',
        url: 'https://www.theodinproject.com/',
        etiqueta: 'Gratis',
      },
    ],
    conceptos: [
      {
        termino: 'Algoritmo',
        analogy: 'Es como una receta de cocina: pasos ordenados que, seguidos en orden, llevan a un resultado (un platillo, o en este caso, una solución).',
        explicacion:
          'Un algoritmo es una lista finita de pasos claros para resolver un problema. Si cambias el orden, el resultado cambia. Si un paso es ambiguo, el resultado falla.',
      },
      {
        termino: 'Variable',
        analogy: 'Es una caja etiquetada donde guardas algo: "caja_nombre" guarda "Ana". Puedes abrir la caja, ver qué hay y reemplazarlo.',
        explicacion:
          'Una variable guarda un valor en memoria y le pone un nombre para usarlo después. El valor puede cambiar mientras el programa corre, pero el nombre queda fijo.',
      },
      {
        termino: 'Condición',
        analogy: 'Es como decidir con un semáforo: si está en verde cruzas, si está en rojo esperas. La calle es la misma, la decisión cambia.',
        explicacion:
          'Una condición evalúa si algo es verdadero o falso y ejecuta un camino distinto según la respuesta. Es la forma en que un programa "toma decisiones".',
      },
      {
        termino: 'Ciclo',
        analogy: 'Es como lavar platos: repites "tomar plato, enjabonar, enjuagar, apilar" hasta que el lavaplatos queda vacío.',
        explicacion:
          'Un ciclo repite instrucciones mientras se cumpla una condición. Sirve para no escribir el mismo código cien veces cuando la tarea se repite.',
      },
    ],
    retoAntiMemorizacion: {
      pregunta:
        'Un café de oficina vende a $2. Si compras 3 cafés y pagas con $10, el cajero te da cambio. ¿Qué NO es parte del algoritmo para calcular tu cambio?',
      opciones: [
        'Multiplicar 3 por 2 para obtener el total de la compra',
        'Restar el total del dinero entregado',
        'Guardar el precio del café en una variable',
        'Calcular cuántas personas trabajan en la cafetería',
      ],
      correcta: 3,
      explicacion:
        'El algoritmo solo necesita datos que afecten el resultado: precio, cantidad y pago. El número de empleados es irrelevante para el cambio. Saber qué IGNORAR es tan importante como saber qué calcular.',
    },
    ejercicios: [
      {
        nivel: 0,
        titulo: 'Lógica pura: la máquina de jugos',
        enunciado:
          'Sin escribir código: describe en español, paso a paso, cómo una máquina de jugos recibiría "fruta", "agua" y "vaso" y entregaría un jugo. Escribe exactamente 5 pasos.',
        pista: 'Piensa en el orden: primero debe recibir la fruta, ¿qué pasaría si intenta servir el vaso antes de licuar?',
      },
      {
        nivel: 0,
        titulo: 'Lógica pura: el ascensor',
        enunciado:
          'Un ascensor está en el piso 3. Escribe en español los pasos que sigue para responder cuando alguien en el piso 7 pulsa el botón. ¿Qué condición decide si sube o baja?',
        pista: 'Compara el piso actual con el piso destino: si destino > actual, sube; si no, baja.',
      },
      {
        nivel: 1,
        titulo: 'Pseudocódigo: media de 3 notas',
        enunciado:
          'Escribe pseudocódigo (en español, con INICIO, LEER, CALCULAR, MOSTRAR) que lea 3 notas, calcule el promedio y muestre "Aprobado" si es mayor o igual a 6.',
        pista: 'Necesitas 3 variables (nota1, nota2, nota3), una para el promedio y una condición con SI... ENTONCES.',
      },
      {
        nivel: 1,
        titulo: 'Pseudocódigo: contador de días',
        enunciado:
          'Escribe pseudocódigo que cuente cuántos días hay entre hoy y tu meta de estudio (en días), mostrando cada día que pasa como "Día N: sigo practicando".',
        pista: 'Usa un ciclo MIENTRAS o PARA que vaya de 1 hasta la meta, mostrando el mensaje en cada vuelta.',
      },
      {
        nivel: 2,
        titulo: 'Código real: conversor de moneda',
        enunciado:
          'Escribe un programa (Python o JavaScript) con una función que reciba una cantidad en dólares y una tasa de cambio, y devuelva el valor convertido. Pruébala con 2 casos.',
        pista: 'En Python: def convertir(dolares, tasa): return dolares * tasa. Luego llama la función e imprime el resultado.',
      },
      {
        nivel: 2,
        titulo: 'Código real: validador de contraseñas',
        enunciado:
          'Escribe un programa que pida una contraseña por teclado y diga si es "débil" (menos de 6 caracteres), "media" (6-9) o "fuerte" (10 o más, y contiene un número).',
        pista: 'Usa len() en Python o .length en JavaScript para el tamaño, y algún método como .test() o revisar carácter por carácter para buscar un dígito.',
      },
    ],
    proyectos: [
      {
        titulo: 'Lista de tareas inteligente',
        descripcion:
          'Una app donde agregas tareas, las marcas como completadas y se agrupan por prioridad. Es el proyecto clásico que integra todo lo básico.',
        checklist: [
          'Permite agregar y eliminar tareas',
          'Permite marcar tareas como completadas',
          'Muestra un contador de tareas pendientes',
          'Guarda las tareas aunque se recargue la página',
        ],
      },
      {
        titulo: 'Página personal (portafolio)',
        descripcion:
          'Tu carta de presentación en internet: quién eres, qué sabes hacer y cómo contactarte. Perfecta para buscar tu primer trabajo tech.',
        checklist: [
          'Sección "sobre mí" con foto o avatar',
          'Lista de habilidades o proyectos',
          'Formulario o enlace de contacto funcional',
          'Se ve bien en celular y en computadora',
        ],
      },
    ],
    generador: {
      escenarios: [
        'una tienda de abarrotes', 'un gimnasio municipal', 'una veterinaria', 'un kiosco de la escuela',
        'una lavandería', 'una biblioteca personal', 'un club de fútbol', 'una panadería',
      ],
      variables: [
        'el nombre del cliente', 'la cantidad de productos', 'el precio unitario', 'la fecha de registro',
        'el tipo de membresía', 'el horario de entrada', 'el número de serie', 'el saldo disponible',
      ],
      objetivos: [
        'calcular el total a pagar aplicando descuentos por cantidad',
        'mostrar un mensaje distinto según el horario de llegada',
        'contar cuántos registros superan cierto valor',
        'buscar un registro por nombre y mostrar su detalle',
        'sumar los valores de la semana y dar el promedio',
        'validar que ningún campo esté vacío antes de guardar',
      ],
      pistas: [
        'Empieza nombrando las variables que necesitas y de qué tipo son.',
        'Primero resuelve el caso simple sin condiciones; agrega las condiciones después.',
        '¿Qué pasa si el valor es cero o negativo? Esa es la validación clave.',
        'Si hay que repetir algo, pregunta cuántas veces: ¿fijo (PARA) o hasta que pase algo (MIENTRAS)?',
        'Divide en 3 pasos: leer datos, procesar, mostrar resultado. Hazlo en ese orden.',
      ],
    },
  },

  datos: {
    info: {
      id: 'datos',
      nombre: 'Ciencia de Datos',
      icono: 'BarChart3',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50 border-emerald-100',
      descripcion:
        'Encuentras historias escondidas en números: ventas, salud, clima, deporte. Conviertes datos en decisiones.',
      lenguaje: 'Python (con pandas)',
      porQueLenguaje:
        'Python domina el análisis de datos por sus librerías gratuitas (pandas, matplotlib) y por la enorme comunidad hispana que comparte soluciones. La sintaxis simple te deja concentrarte en los datos, no en el código.',
      fraseMotivacional:
        'Detrás de cada dato hay una persona real esperando una mejor decisión. Tú serás quien la traduzca.',
    },
    recursos: [
      {
        nombre: 'Kaggle Learn',
        descripcion: 'Micro-cursos gratuitos de Python, pandas, visualización y machine learning con certificado.',
        url: 'https://www.kaggle.com/learn',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'Khan Academy - Estadística',
        descripcion: 'Base matemática y estadística desde cero, en español, con ejercicios interactivos.',
        url: 'https://es.khanacademy.org/math/statistics-probability',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'Google Data Analytics (auditado)',
        descripcion: 'Puedes auditar el curso gratis en Coursera y ver todo el contenido de análisis de datos.',
        url: 'https://www.coursera.org/professional-certificates/google-data-analytics',
        etiqueta: 'Gratis (auditar)',
      },
      {
        nombre: 'W3Schools - SQL',
        descripcion: 'Tutorial interactivo de SQL con editor integrado para practicar consultas sin instalar nada.',
        url: 'https://www.w3schools.com/sql/',
        etiqueta: 'Gratis',
      },
    ],
    conceptos: [
      {
        termino: 'Conjunto de datos',
        analogy: 'Es como el padrín de una boda: una tabla donde cada fila es un invitado y cada columna una característica (nombre, mesa, menú).',
        explicacion:
          'Un dataset es una colección organizada de datos, normalmente en filas y columnas. Cada fila es un caso (una persona, una venta) y cada columna un atributo.',
      },
      {
        termino: 'Promedio',
        analogy: 'Es como repartir una pizza entre amigos en partes iguales: nadie cuenta los pedazos individuales, solo el tamaño del pedazo que a todos les toca.',
        explicacion:
          'El promedio resume muchos valores en uno solo, pero puede engañar: si un millonario entra a un bar, el "promedio" de dinero del lugar se dispara.',
      },
      {
        termino: 'Correlación',
        analogy: 'Es notar que cuando llueve, la gente llega más tarde al trabajo. Caminan juntos, pero ¿la lluvia causa la tardanza o ambas vienen de otra causa?',
        explicacion:
          'Dos variables se correlacionan cuando se mueven juntas. Correlación NO implica causalidad: el helado y los ahogamientos suben juntos en verano, pero el helado no causa ahogamientos.',
      },
      {
        termino: 'Valor atípico (outlier)',
        analogy: 'Es el único auto amarillo en un estacionamiento lleno de grises. Resalta tanto que a veces revela un error... y a veces el dato más importante.',
        explicacion:
          'Un outlier se aleja mucho del resto de los datos. Puede ser un error de captura (edad: 250 años) o el hallazgo más valioso (un cliente que compra 100 veces más).',
      },
    ],
    retoAntiMemorizacion: {
      pregunta:
        'En una tienda, el promedio de compras es $50, pero un solo cliente compró $9,000. Tu jefe dice "el cliente promedio gasta mucho más este mes". ¿Qué le respondes con los datos?',
      opciones: [
        'Tiene razón: el promedio subió y eso es todo lo que importa',
        'El promedio está distorsionado por un outlier; la mediana refleja mejor al cliente típico',
        'Hay que eliminar al cliente que gastó $9,000 de la base de datos',
        'Los promedios siempre mienten y no sirven para nada',
      ],
      correcta: 1,
      explicacion:
        'Un solo valor extremo arrastra el promedio. La mediana (el valor de en medio) no se deja distorsionar. Y nunca se eliminan datos por conveniencia: se analizan aparte, porque podrían ser el hallazgo más valioso.',
    },
    ejercicios: [
      {
        nivel: 0,
        titulo: 'Lógica pura: la fila del salón',
        enunciado:
          'Sin código: si tu salón tiene estaturas registradas, ¿cómo encontrarías "la estatura típica" a mano? Describe qué cuenta, qué compara y qué descarta.',
        pista: 'Hay dos formas: sumar todo y dividir (promedio) u ordenar y tomar el del medio (mediana). ¿Cuál resiste mejor un dato loco?',
      },
      {
        nivel: 0,
        titulo: 'Lógica pura: el rastreo del error',
        enunciado:
          'Te dan una lista de edades y una dice 250. Describe los pasos para decidir si es un error de captura o un dato válido, sin borrarla de inmediato.',
        pista: 'Compara con el resto: ¿cuál es el rango de las demás? ¿Existe algún contexto donde 250 sería válido? ¿Quién capturó el dato?',
      },
      {
        nivel: 1,
        titulo: 'Pseudocódigo: promedio de la tienda',
        enunciado:
          'Escribe pseudocódigo que lea 10 montos de venta, calcule el promedio y muestre cuántas ventas quedaron por encima de ese promedio.',
        pista: 'Necesitas dos recorridos: uno para sumar y calcular el promedio, y otro para contar cuántos lo superan.',
      },
      {
        nivel: 1,
        titulo: 'Pseudocódigo: el detector de la moda',
        enunciado:
          'Escribe pseudocódigo que encuentre cuál valor se repite más veces en una lista de colores ("la moda").',
        pista: 'Guarda cada valor distinto y un contador. Cada vez que vuelvas a verlo, suma 1. Al final, el de mayor contador gana.',
      },
      {
        nivel: 2,
        titulo: 'Código real: tabla resumen',
        enunciado:
          'Con Python y una lista de diccionarios de ventas (producto, monto, día), calcula: total del mes, producto más vendido y promedio por día. Imprime un resumen claro.',
        pista: 'Puedes empezar sin pandas: un diccionario donde la clave sea el producto y el valor el acumulado de montos resuelve el más vendido.',
      },
      {
        nivel: 2,
        titulo: 'Código real: limpieza de datos',
        enunciado:
          'Dada una lista con valores sucios (["25", "30", "abc", "27", ""]), escribe un programa que convierta a números los que se pueda y reporte cuántos valores inválidos encontró.',
        pista: 'En Python, intenta la conversión con try/except: si int(valor) falla, cuenta el error y continúa con el siguiente.',
      },
    ],
    proyectos: [
      {
        titulo: 'Análisis de tus gastos personales',
        descripcion:
          'Registras tus gastos de un mes y los analizas con Python: categorías, promedio, gasto máximo y 3 hallazgos escritos en español.',
        checklist: [
          'Los datos están en una tabla o archivo (CSV puede ser)',
          'Calcula total, promedio y categoría con más gasto',
          'Encuentra al menos 1 valor atípico y lo explicas',
          'Escribe 3 conclusiones en lenguaje cotidiano',
        ],
      },
      {
        titulo: 'Tablero de tendencias de clima',
        descripcion:
          'Tomas datos públicos de temperatura de tu ciudad y respondes: ¿ha cambiado algo en 10 años? Presentas con un gráfico y una conclusión honesta.',
        checklist: [
          'Los datos provienen de una fuente pública citada',
          'Hay al menos un gráfico legible con títulos y etiquetas',
          'Distinción entre promedio y mediana en la interpretación',
          'Incluye una limitación del análisis (correlación vs causa)',
        ],
      },
    ],
    generador: {
      escenarios: [
        'un puesto de frutas del mercado', 'una suscripción de streaming', 'una lista de reproducción musical',
        'las ventas de un food truck', 'las visitas de una página web', 'los goles de un torneo escolar',
        'un censo de mascotas del barrio', 'los tiempos de llegada de un tren',
      ],
      variables: [
        'el monto de la venta', 'la fecha del registro', 'la categoría del producto', 'el número de visitantes',
        'la duración en minutos', 'el puntaje obtenido', 'la edad del participante', 'la cantidad de unidades',
      ],
      objetivos: [
        'calcular el promedio y la mediana y explicar por qué difieren',
        'encontrar el valor máximo y en qué momento ocurrió',
        'agrupar por categoría y sumar los totales de cada una',
        'detectar valores atípicos usando el rango como referencia',
        'contar cuántos registros superan un umbral dado',
        'calcular el porcentaje que representa cada categoría del total',
      ],
      pistas: [
        'Ordena los datos mentalmente antes de calcular: la mediana necesita el valor de en medio.',
        'Para agrupar, un diccionario (objeto) donde la clave sea la categoría te salva.',
        'Un outlier se puede detectar comparando cada valor con el promedio ± un margen.',
        'Porcentajes: (parte / total) * 100. Asegúrate de que el total no sea cero.',
        'Primero imprime los datos crudos; un análisis sobre datos mal leídos no sirve de nada.',
      ],
    },
  },

  soporte: {
    info: {
      id: 'soporte',
      nombre: 'Soporte Técnico',
      icono: 'Wrench',
      color: 'text-amber-600',
      bg: 'bg-amber-50 border-amber-100',
      descripcion:
        'Eres el traductor entre la tecnología y las personas: diagnosticas, resuelves y enseñas. Todo funciona gracias a alguien como tú.',
      lenguaje: 'Bash / Línea de comandos',
      porQueLenguaje:
        'La terminal es el idioma universal del soporte: diagnósticos de red, permisos, procesos y automatización en cualquier sistema, sin instalar nada. Se aprende haciendo, no memorizando.',
      fraseMotivacional:
        'No naciste sabiendo reiniciar el router: aprendiste que hay pasos. Esa misma paciencia te llevará lejos.',
    },
    recursos: [
      {
        nombre: 'Cisco Networking Academy',
        descripcion: 'Cursos gratuitos de redes, hardware y soporte IT con certificado (curso IT Essentials).',
        url: 'https://www.netacad.com/courses/it-essentials',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'Google IT Support (auditado)',
        descripcion: 'Puedes auditar gratis el certificado de soporte IT de Google en Coursera y acceder a todo el contenido.',
        url: 'https://www.coursera.org/professional-certificates/google-it-support',
        etiqueta: 'Gratis (auditar)',
      },
      {
        nombre: 'Khan Academy - Computación',
        descripcion: 'Fundamentos de cómo funcionan las computadoras e internet, explicados visualmente.',
        url: 'https://es.khanacademy.org/computing/computers-and-internet',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'The Missing Semester (MIT)',
        descripcion: 'Curso gratuito del MIT sobre terminal, git y herramientas que todo técnico debe dominar.',
        url: 'https://missing.cs.mit.edu/',
        etiqueta: 'Gratis',
      },
    ],
    conceptos: [
      {
        termino: 'Diagnóstico',
        analogy: 'Es como cuando tu auto no enciende: antes de abrir el capó preguntas si enciende la luz, suena la bomba, tiene gasolina. Cada respuesta descarta una causa.',
        explicacion:
          'Diagnosticar es separar causas por eliminación, cambiando UNA cosa a la vez. Si cambias tres cosas y funciona, no sabrás cuál era la solución.',
      },
      {
        termino: 'Red',
        analogy: 'Es el sistema de correos de tu casa: el router es el conserje que recibe todas las cartas y las reparte a los departamentos correctos.',
        explicacion:
          'Una red conecta dispositivos para compartir información. El router asigna direcciones internas y envía el tráfico entre tu casa e internet.',
      },
      {
        termino: 'Permisos',
        analogy: 'Son las llaves de un edificio: tu llave abre tu apartamento pero no el de tu vecino, y la del encargado abre el cuarto de máquinas.',
        explicacion:
          'Los permisos definen quién puede leer, escribir o ejecutar algo. El usuario "administrador" es el que tiene todas las llaves, por eso es peligroso usarlo todo el tiempo.',
      },
      {
        termino: 'Backup',
        analogy: 'Es la foto de tus documentos antes de firmar: si el original se mancha o se pierde, no perdiste nada.',
        explicacion:
          'Un backup es una copia de seguridad en otro lugar físico o en la nube. La regla 3-2-1: 3 copias, en 2 medios distintos, 1 fuera de casa.',
      },
    ],
    retoAntiMemorizacion: {
      pregunta:
        'Un usuario dice "el internet no funciona" y tu ping a google.com desde SU computadora falla, pero desde la tuya funciona. ¿Cuál es tu PRÓXIMO paso más profesional?',
      opciones: [
        'Reiniciar el router de inmediato: es la solución universal',
        'Verificar si su computadora tiene una dirección IP válida y si puede alcanzar al router (gateway)',
        'Decirle que es un problema de su equipo y escalar el ticket',
        'Instalar un antivirus y esperar a que mejore',
      ],
      correcta: 1,
      explicacion:
        'Diagnóstico por eliminación: si tu equipo alcanza internet pero el suyo no, la falla está entre su equipo y el router. Verificar IP y gateway es el paso lógico. Reiniciar sin diagnosticar es adivinar.',
    },
    ejercicios: [
      {
        nivel: 0,
        titulo: 'Lógica pura: la lámpara que no enciende',
        enunciado:
          'Sin código: una lámpara de escritorio no enciende. Escribe los pasos de diagnóstico en orden, cada uno descartando una causa (enchufe, cable, foco, interruptor).',
        pista: 'Empieza por lo más simple y probable (¿está enchufada?) y termina por lo más costoso o complejo (cambiar el foco).',
      },
      {
        nivel: 0,
        titulo: 'Lógica pura: el mensaje "sin conexión"',
        enunciado:
          'Un vecino te llama: "no tengo internet". Lista TODAS las preguntas que le harías antes de ir a su casa, y explica qué descarta cada respuesta.',
        pista: 'Preguntas útiles: ¿todos los dispositivos o solo uno? ¿Wi-Fi o cable? ¿El router tiene luces? Cada respuesta reduce el mapa de causas.',
      },
      {
        nivel: 1,
        titulo: 'Pseudocódigo: el asistente de diagnóstico',
        enunciado:
          'Escribe pseudocódigo de un asistente que pregunta "¿enciende el equipo?" y guía según la respuesta (SÍ/NO) hasta 3 preguntas, sugiriendo una acción en cada rama.',
        pista: 'Es un árbol de decisiones: cada SI/NO abre una sub-condición. Máximo 3 niveles para que no se vuelva infinito.',
      },
      {
        nivel: 1,
        titulo: 'Pseudocódigo: bitácora de tickets',
        enunciado:
          'Escribe pseudocódigo que registre tickets de soporte (código, descripción, prioridad) y muestre al final cuántos son de prioridad ALTA.',
        pista: 'Usa un ciclo PARA N tickets. Dentro, una condición SI prioridad == "ALTA" que aumente un contador.',
      },
      {
        nivel: 2,
        titulo: 'Comandos reales: la tarjeta de red',
        enunciado:
          'En tu terminal, descubre: tu dirección IP, la dirección del router (gateway) y haz ping a un sitio web. Documenta cada comando y qué te respondió.',
        pista: 'En Windows: ipconfig. En Linux/Mac: ip addr o ifconfig, y "ip route" o "route -n" para el gateway. El ping es igual en todos.',
      },
      {
        nivel: 2,
        titulo: 'Comandos reales: el espacio en disco',
        enunciado:
          'Escribe y ejecuta comandos para: ver cuánto espacio libre queda en tu disco, listar los 5 archivos más grandes de una carpeta y verificar la memoria RAM disponible.',
        pista: 'En Linux/Mac: df -h, du -ah . | sort -rh | head -6, free -h. En Windows: usa PowerShell con Get-PSDrive y Get-ChildItem | Sort Length -Descending.',
      },
    ],
    proyectos: [
      {
        titulo: 'Manual de soporte para tu familia',
        descripcion:
          'Un documento con los 10 problemas más comunes de tu casa (Wi-Fi lento, impresora atascada, correo lleno) y su solución paso a paso con capturas.',
        checklist: [
          'Cubre 10 problemas reales que hayan ocurrido',
          'Cada solución tiene pasos numerados y capturas',
          'Incluye una sección "cuándo escalar" (qué NO intentar)',
          'Está guardado en un lugar accesible para todos',
        ],
      },
      {
        titulo: 'Red casera documentada',
        descripcion:
          'Mapeas tu red de casa: dispositivos, IPs, contraseñas de admin (¡guardadas con seguridad!), y creas un plan de respaldo de los archivos críticos.',
        checklist: [
          'Diagrama o lista de dispositivos conectados',
          'Registro de IPs fijas y del rango del router',
          'Plan 3-2-1 de respaldo para los archivos importantes',
          'Checklist mensual de mantenimiento (actualizaciones, limpieza)',
        ],
      },
    ],
    generador: {
      escenarios: [
        'un consultorio dental', 'una cafeteria', 'un centro comunitario', 'una escuela de primaria',
        'un pequeño hotel', 'una ferretería de barrio', 'un estudio de fotografía', 'un gym de barrio',
      ],
      variables: [
        'el router principal', 'la impresora compartida', 'el punto de acceso Wi-Fi', 'la computadora del mostrador',
        'el servidor de archivos', 'el sistema de cámaras', 'la laptop del gerente', 'el escáner de códigos',
      ],
      objetivos: [
        'no enciende aunque esté conectado a la corriente',
        'se conecta a la red pero no alcanza internet',
        'funciona muy lento solo en ciertos horarios',
        'se desconecta cada cierto tiempo y hay que reiniciarlo',
        'no es visible para otros dispositivos de la red',
        'muestra un error al intentar imprimir o guardar',
      ],
      pistas: [
        'Diagnóstico por eliminación: cambia UNA cosa a la vez y documenta el resultado.',
        'Separa las capas: ¿problema de energía, de red, de software o de hardware?',
        'Antes de tocar, pregunta: ¿cuándo empezó? ¿qué cambió ese día?',
        'Si otros dispositivos funcionan bien, el problema casi nunca es el router.',
        'Documenta cada paso como si otro técnico tuviera continuar después de ti.',
      ],
    },
  },

  ciber: {
    info: {
      id: 'ciber',
      nombre: 'Ciberseguridad',
      icono: 'ShieldCheck',
      color: 'text-rose-600',
      bg: 'bg-rose-50 border-rose-100',
      descripcion:
        'Proteges personas y empresas de quienes buscan robar, engañar o destruir. Es un ajedrez donde siempre mueves primero.',
      lenguaje: 'Python (para scripting defensivo)',
      porQueLenguaje:
        'Python permite automatizar detecciones, analizar logs y crear herramientas propias sin ser un experto. Además, la comunidad de seguridad publica scripts gratis para aprender.',
      fraseMotivacional:
        'El mejor hacker es el que protege. Con cada cosa que aprendes, alguien estará más seguro porque tú existes.',
    },
    recursos: [
      {
        nombre: 'Cisco Networking Academy - Cybersecurity',
        descripcion: 'Curso introductorio gratuito de ciberseguridad con certificado de Cisco.',
        url: 'https://www.netacad.com/courses/introduction-to-cybersecurity',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'TryHackMe (salas gratuitas)',
        descripcion: 'Laboratorios prácticos de hacking ético y defensa, muchas salas totalmente gratis.',
        url: 'https://tryhackme.com/',
        etiqueta: 'Gratis (parcial)',
      },
      {
        nombre: 'CS50 Cybersecurity',
        descripcion: 'Curso de Harvard sobre fundamentos de seguridad, cifrado y riesgo, gratuito en línea.',
        url: 'https://cs50.harvard.edu/cybersecurity/',
        etiqueta: 'Gratis',
      },
      {
        nombre: 'OWASP Top 10',
        descripcion: 'La lista oficial de las 10 vulnerabilidades web más comunes, en español y gratuita.',
        url: 'https://owasp.org/Top10/es/',
        etiqueta: 'Gratis',
      },
    ],
    conceptos: [
      {
        termino: 'Cifrado',
        analogy: 'Es cuando tú y tu hermano inventan un idioma secreto de niños: aunque alguien escuche, no entiende nada sin la clave.',
        explicacion:
          'El cifrado convierte información legible en algo ilegible sin la clave correcta. HTTPS en tu navegador significa que tu conversación con esa página viaja cifrada.',
      },
      {
        termino: 'Phishing',
        analogy: 'Es el timo del vecino falso: alguien disfrazado de cartero con un uniforme casi perfecto, pidiendo que le firmes un paquete que no existe.',
        explicacion:
          'El phishing simula ser una entidad de confianza para robar credenciales. Se detecta revisando el remitente real, las URLs y preguntando "¿yo esperaba esto?"',
      },
      {
        termino: 'Contraseña segura',
        analogy: 'No es una cerradura más grande: es una puerta con una palabra que solo tú sabes y que no está escrita en ningún papel pegado al monitor.',
        explicacion:
          'La seguridad de una contraseña depende de su longitud y su unicidad. "Correct Horse Battery Staple" (4 palabras al azar) es más segura que "P@ssw0rd1".',
      },
      {
        termino: 'Actualización',
        analogy: 'Es cambiar la cerradura después de que el cerrajero anuncia en la tele que la vieja ya tiene falla conocida.',
        explicacion:
          'Las actualizaciones no son solo estética: parchan vulnerabilidades que ya son públicas. Un sistema sin actualizar es una puerta con la llave bajo el felpudo.',
      },
    ],
    retoAntiMemorizacion: {
      pregunta:
        'Recibes un SMS: "Su banco ha bloqueado su cuenta. Ingrese su clave aquí: banco-seguro-verificar.com". Es idéntico al logo del banco. ¿Cuál es la señal MÁS reveladora de fraude?',
      opciones: [
        'El mensaje llegó en la tarde y los bancos trabajan de mañana',
        'El dominio no es el oficial del banco (banco-seguro-verificar.com no es bancolombia.com, por ejemplo)',
        'El mensaje usa mayúsculas y eso da mala suerte',
        'El logo parece ligeramente más pequeño de lo normal',
      ],
      correcta: 1,
      explicacion:
        'El dominio web es la identidad real en internet: los logos se copian en segundos, los dominios no. Verificar el remitente y el dominio real es el hábito número 1 de ciberdefensa.',
    },
    ejercicios: [
      {
        nivel: 0,
        titulo: 'Lógica pura: la carta sospechosa',
        enunciado:
          'Sin código: te llega un correo de "tu banco". Escribe una checklist de 5 verificaciones que harías ANTES de hacer clic en cualquier enlace, y qué descarta cada una.',
        pista: 'Piensa en: remitente real, dominio del enlace (¿apunta a donde dice?), urgencia artificial, adjuntos, ¿yo esperaba este correo?',
      },
      {
        nivel: 0,
        titulo: 'Lógica pura: la llave bajo el felpudo',
        enunciado:
          'Clasifica estas 4 contraseñas de más débil a más fuerte y explica por qué: "123456", "MiPerro123", "azul-verde-cielo-luna", "P@ssw0rd".',
        pista: 'La longitud vence a la complejidad: una frase de 4 palabras aleatorias gana a una palabra "compleja" pero corta o predecible.',
      },
      {
        nivel: 1,
        titulo: 'Pseudocódigo: el validador de contraseñas',
        enunciado:
          'Escribe pseudocódigo que pida una contraseña y verifique: mínimo 12 caracteres, al menos un número y al menos un símbolo. Muestra qué requisito falta si no cumple.',
        pista: 'Cada requisito es una condición independiente. Guarda un contador de fallos y muestra un mensaje por cada uno.',
      },
      {
        nivel: 1,
        titulo: 'Pseudocódigo: el detector de phishing',
        enunciado:
          'Escribe pseudocódigo de un asistente que pregunte 4 señales de un mensaje (¿urgencia?, ¿dominio raro?, ¿pide clave?, ¿adjunto?) y dé un veredicto: Sospechoso o Seguro.',
        pista: 'Cuenta cuántas señales se cumplieron. Si 2 o más, el veredicto es sospechoso. Si 0, es probablemente seguro.',
      },
      {
        nivel: 2,
        titulo: 'Código real: generador de contraseñas',
        enunciado:
          'Escribe un programa (Python) que genere una contraseña aleatoria de longitud configurable, con letras, números y símbolos, y que permita excluirt caracteres confusos (l, 1, I, O, 0).',
        pista: 'Usa el módulo random y una cadena con todos los caracteres permitidos. random.choice(caracteres) dentro de un ciclo de N vueltas.',
      },
      {
        nivel: 2,
        titulo: 'Código real: analizador de logs',
        enunciado:
          'Dada una lista de registros ["usuario1-EXITO", "usuario2-FALLO", "usuario2-FALLO", ...], escribe un programa que cuente los fallos por usuario y alerte si alguno supera 3 intentos.',
        pista: 'Un diccionario donde la clave es el usuario y el valor el contador de fallos. Al final, un ciclo que revise qué usuarios superan el umbral.',
      },
    ],
    proyectos: [
      {
        titulo: 'Auditoría de seguridad de tu casa',
        descripcion:
          'Revisas tus cuentas, dispositivos y hábitos digitales: contraseñas repetidas, dobles factores activos, actualizaciones pendientes. Documentas y corriges.',
        checklist: [
          'Inventario de al menos 10 cuentas o dispositivos',
          'Identificación de contraseñas repetidas o débiles',
          'Activación de doble factor en lo crítico (banco, correo)',
          'Plan de actualizaciones y de respaldo',
        ],
      },
      {
        titulo: 'Campaña anti-phishing para tu círculo',
        descripcion:
          'Creas material sencillo (infografía, quiz, video corto) para que tu familia detecte correos y SMS fraudulentos, y lo presentas en una charla de 10 minutos.',
        checklist: [
          'Explica las 4 señales principales de phishing',
          'Incluye 3 ejemplos reales (anonimizados) o simulados',
          'Tiene una actividad interactiva (quiz o juego)',
          'Muestra qué hacer si ya caíste (pasos de remediación)',
        ],
      },
    ],
    generador: {
      escenarios: [
        'una tienda en línea', 'el portal de un banco pequeño', 'la red Wi-Fi de un café', 'el correo de una empresa',
        'el sistema de turnos de un hospital', 'una app de entregas a domicilio', 'el sitio web de una escuela',
        'un servidor de archivos compartidos',
      ],
      variables: [
        'las contraseñas de los usuarios', 'los enlaces de un correo', 'el acceso remoto al servidor',
        'la conexión entre la app y el servidor', 'los archivos que se suben al sistema', 'el router del edificio',
        'las sesiones de usuario activas', 'los datos personales de los clientes',
      ],
      objetivos: [
        'detectar intentos repetidos de acceso fallido',
        'validar que un enlace recibido es legítimo antes de abrirlo',
        'cifrar los datos sensibles mientras viajan por la red',
        'limitar los intentos de inicio de sesión antes de bloquear',
        'revisar qué software tiene actualizaciones de seguridad pendientes',
        'formar a los usuarios para que reconozcan mensajes falsos',
      ],
      pistas: [
        'Piensa en 3 capas: prevenir (evitar que ocurra), detectar (enterarte a tiempo) y reaccionar (qué hacer después).',
        'Nunca confíes en datos que llegan del exterior sin validarlos primero.',
        'La defensa en profundidad: si una barrera falla, debe haber otra detrás.',
        'Los errores humanos son la puerta más común: la tecnología sola no basta.',
        'Documenta el incidente como si fueras a explicárselo a alguien sin conocimientos técnicos.',
      ],
    },
  },
};

export const DESCOMPONER_RETOS: DescomposicionReto[] = [
  {
    titulo: 'Sistema de turnos de hospital',
    descripcion:
      'Un hospital necesita que los pacientes agenden citas por especialidad, que ningún doctor reciba dos citas al mismo tiempo, y que los pacientes reciban recordatorio el día antes.',
    bloquesEsperados: {
      entradas: ['datos del paciente', 'especialidad médica', 'fecha y hora deseada'],
      procesos: ['consultar la agenda del doctor', 'asignar el turno', 'generar el recordatorio'],
      validaciones: ['que el horario no esté ocupado', 'que la fecha sea futura', 'que la especialidad exista'],
      salidas: ['confirmación de la cita', 'recordatorio enviado', 'agenda actualizada del doctor'],
    },
  },
  {
    titulo: 'Detector de fraudes',
    descripcion:
      'Un banco quiere revisar cada transacción con tarjeta en tiempo real y marcar como sospechosas las que se alejen del comportamiento habitual del cliente (monto, ubicación, frecuencia).',
    bloquesEsperados: {
      entradas: ['transacción (monto, ubicación, hora)', 'historial del cliente', 'reglas de comportamiento normal'],
      procesos: ['comparar la transacción con el historial', 'calcular un puntaje de riesgo', 'clasificar como normal o sospechosa'],
      validaciones: ['que la tarjeta exista y esté activa', 'que el monto sea razonable para el perfil', 'que la ubicación sea posible en ese tiempo'],
      salidas: ['aprobación o bloqueo de la transacción', 'alerta al cliente', 'registro para el equipo de riesgo'],
    },
  },
  {
    titulo: 'Delivery de barrio',
    descripcion:
      'Un negocio de comida quiere una app donde los clientes pidan, se asigne el repartidor más cercano disponible y el cliente vea el estado de su pedido en tiempo real.',
    bloquesEsperados: {
      entradas: ['pedido del cliente', 'ubicación de entrega', 'repartidores disponibles'],
      procesos: ['asignar repartidor más cercano', 'calcular la ruta', 'actualizar el estado del pedido'],
      validaciones: ['que haya repartidor libre', 'que la dirección sea válida y dentro de la cobertura', 'que el pago sea confirmado'],
      salidas: ['confirmación del pedido', 'estado visible para el cliente', 'pago liquidado al repartidor'],
    },
  },
  {
    titulo: 'Biblioteca escolar digital',
    descripcion:
      'Una escuela quiere que los alumnos pidan libros en línea, que no se preste el mismo ejemplar a dos personas a la vez y que se envíe recordatorio de devolución.',
    bloquesEsperados: {
      entradas: ['solicitud del alumno', 'inventario de libros', 'fecha de devolución'],
      procesos: ['verificar disponibilidad', 'registrar el préstamo', 'programar el recordatorio'],
      validaciones: ['que el libro esté disponible', 'que el alumno no tenga más de N préstamos', 'que la fecha de devolución sea razonable'],
      salidas: ['confirmación del préstamo', 'recordatorio de devolución', 'inventario actualizado'],
    },
  },
];

export const GENERADORES: Record<AreaId, GeneradorPlantilla> = {
  desarrollo: AREA_DATA.desarrollo.generador,
  datos: AREA_DATA.datos.generador,
  soporte: AREA_DATA.soporte.generador,
  ciber: AREA_DATA.ciber.generador,
};
