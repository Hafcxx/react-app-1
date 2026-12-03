import { CHARACTER_CLASSES, LEVEL_STATES, QUESTION_DIFFICULTIES } from '../../../domain/enums/gameEnums.js'

export const demoUser = {
  id: 'user-demo',
  username: 'luna',
  email: 'luna@aventura.cl',
  password: 'aventura',
}

export const demoCharacter = {
  id: 'character-demo',
  name: 'Luna',
  className: CHARACTER_CLASSES.MAGE,
  appearance: 'luna',
  level: 4,
  experience: 320,
  tokens: 245,
  currentChapterId: 'capitulo-2',
  currentLevelId: 'nivel-2-1',
  unlockedAbilities: ['maga-estrella'],
}

export const characterClasses = Object.values(CHARACTER_CLASSES).map((name, index) => ({
  id: `clase-${index + 1}`,
  name,
  description: [
    'Resiste los desafíos y protege a su equipo.',
    'Domina la magia y transforma los números.',
    'Combina sabiduría, apoyo y conocimiento.',
    'Encuentra patrones con precisión y astucia.',
  ][index],
  icon: ['🛡️', '🔮', '✨', '🏹'][index],
}))

export const classAbilities = [
  { id: 'guerrero-mitad', name: '50/50', description: 'Elimina dos respuestas incorrectas.', effect: 'Descarta dos alternativas en una pregunta.', price: 90, icon: '⚔️', className: CHARACTER_CLASSES.WARRIOR },
  { id: 'guerrero-escudo', name: 'Escudo de saber', description: 'Un error no reduce tu energía.', effect: 'Bloquea un contraataque.', price: 120, icon: '🛡️', className: CHARACTER_CLASSES.WARRIOR },
  { id: 'maga-estrella', name: 'Estrella guía', description: 'Una pista ilumina el camino.', effect: 'Resalta una alternativa correcta.', price: 90, icon: '🌟', className: CHARACTER_CLASSES.MAGE },
  { id: 'maga-cometa', name: 'Cometa arcano', description: 'Desata un poderoso hechizo.', effect: 'Duplica el daño de una respuesta correcta.', price: 130, icon: '☄️', className: CHARACTER_CLASSES.MAGE },
  { id: 'sacerdote-luz', name: 'Luz sanadora', description: 'Recupera fuerzas en combate.', effect: 'Restaura parte de tu energía.', price: 90, icon: '💫', className: CHARACTER_CLASSES.PRIEST },
  { id: 'sacerdote-sabiduria', name: 'Sabiduría antigua', description: 'Recibe una pista del oráculo.', effect: 'Muestra una pista matemática.', price: 120, icon: '📜', className: CHARACTER_CLASSES.PRIEST },
  { id: 'cazadora-precision', name: 'Tiro certero', description: 'Una flecha encuentra la respuesta.', effect: 'Elimina una alternativa incorrecta.', price: 90, icon: '🎯', className: CHARACTER_CLASSES.HUNTER },
  { id: 'cazadora-trampa', name: 'Trampa de patrones', description: 'Reduce la fuerza del enemigo.', effect: 'Reduce el daño de un contraataque.', price: 120, icon: '🪤', className: CHARACTER_CLASSES.HUNTER },
]

const level = (id, chapterId, name, objective, topic, state, experience, tokens) => ({
  id, chapterId, name, objective, topic, state, reward: { id: `recompensa-${id}`, experience, tokens },
})

export const chapters = [
  { id: 'capitulo-1', name: 'La caída del Reino', description: 'Las antiguas puertas se han cerrado. Reúne las pistas para recuperar la corona.', topics: ['Números hasta 10 000', 'Adición y sustracción'], progress: 100, levels: [
    level('nivel-1-1', 'capitulo-1', 'La puerta sellada', 'Leer y representar números de cuatro cifras.', 'Valor posicional', LEVEL_STATES.COMPLETED, 80, 35),
    level('nivel-1-2', 'capitulo-1', 'El puente de piedra', 'Resolver adiciones y sustracciones.', 'Operaciones', LEVEL_STATES.COMPLETED, 90, 40),
  ] },
  { id: 'capitulo-2', name: 'El Bosque de los Enigmas', description: 'Criaturas curiosas protegen los senderos de este bosque encantado.', topics: ['Multiplicación', 'División', 'Patrones'], progress: 35, levels: [
    level('nivel-2-1', 'capitulo-2', 'El claro de los duendes', 'Resolver multiplicaciones con estrategias.', 'Multiplicación', LEVEL_STATES.AVAILABLE, 100, 45),
    level('nivel-2-2', 'capitulo-2', 'La guarida del trol', 'Relacionar multiplicación y división.', 'División', LEVEL_STATES.LOCKED, 110, 50),
  ] },
  { id: 'capitulo-3', name: 'La Ciudad Imposible', description: 'Calles geométricas y acertijos esperan entre sus torres.', topics: ['Geometría', 'Perímetro', 'Ángulos'], progress: 0, levels: [
    level('nivel-3-1', 'capitulo-3', 'La plaza de los polígonos', 'Reconocer figuras y sus propiedades.', 'Geometría', LEVEL_STATES.LOCKED, 120, 55),
    level('nivel-3-2', 'capitulo-3', 'Torres simétricas', 'Identificar simetrías en figuras.', 'Geometría', LEVEL_STATES.LOCKED, 120, 55),
  ] },
  { id: 'capitulo-4', name: 'La Torre del Tiempo', description: 'Mide cada paso antes de que los relojes mágicos den la medianoche.', topics: ['Medición', 'Tiempo', 'Longitud'], progress: 0, levels: [
    level('nivel-4-1', 'capitulo-4', 'El reloj sin agujas', 'Leer y calcular intervalos de tiempo.', 'Medición del tiempo', LEVEL_STATES.LOCKED, 130, 60),
    level('nivel-4-2', 'capitulo-4', 'Escaleras infinitas', 'Comparar unidades de medida.', 'Longitud', LEVEL_STATES.LOCKED, 130, 60),
  ] },
  { id: 'capitulo-5', name: 'El Observatorio del Destino', description: 'Descifra los datos celestes para descubrir el camino.', topics: ['Tablas', 'Gráficos', 'Probabilidades'], progress: 0, levels: [
    level('nivel-5-1', 'capitulo-5', 'El mapa estelar', 'Interpretar información en tablas.', 'Datos', LEVEL_STATES.LOCKED, 140, 65),
    level('nivel-5-2', 'capitulo-5', 'La lluvia de estrellas', 'Describir posibilidades de eventos.', 'Probabilidades', LEVEL_STATES.LOCKED, 140, 65),
  ] },
  { id: 'capitulo-6', name: 'El Desafío Final', description: 'La última prueba reúne todo lo aprendido en tu aventura.', topics: ['Desafíos integrados', 'Estrategias matemáticas'], progress: 0, levels: [
    level('nivel-6-1', 'capitulo-6', 'El guardián del saber', 'Aplicar estrategias en problemas variados.', 'Desafío integrado', LEVEL_STATES.LOCKED, 200, 100),
    level('nivel-6-2', 'capitulo-6', 'La corona restaurada', 'Compartir todo lo aprendido.', 'Repaso general', LEVEL_STATES.LOCKED, 250, 120),
  ] },
]

export const storyScenes = {
  'nivel-2-1': [
    { id: 'escena-1', speaker: 'Luna', portrait: 'luna', illustration: '🌲', text: 'El sendero se bifurca entre árboles enormes. Un duende aparece sobre una raíz brillante.' },
    { id: 'escena-2', speaker: 'Pipo, el duende', portrait: 'pipo', illustration: '🍄', text: 'Para cruzar el claro, resuelve mi acertijo. Hay 4 cestas con 6 bayas cada una. ¿Cuántas bayas reunimos?' },
    { id: 'escena-3', speaker: 'Luna', portrait: 'luna', illustration: '✨', text: 'Multiplicar es sumar grupos iguales: 6 + 6 + 6 + 6 = 24. ¡La magia de los grupos nos muestra el camino!' },
  ],
  'nivel-1-1': [
    { id: 'escena-4', speaker: 'Guardián del Reino', portrait: 'guardia', illustration: '🏰', text: 'La puerta reconoce los números. En 3 482, cada cifra ocupa un lugar y tiene un valor.' },
    { id: 'escena-5', speaker: 'Luna', portrait: 'luna', illustration: '🔢', text: 'El 3 representa 3 000, el 4 representa 400, el 8 representa 80 y el 2 representa 2.' },
  ],
  'nivel-1-2': [
    { id: 'escena-6', speaker: 'Guardián del Reino', portrait: 'guardia', illustration: '🌉', text: 'El puente de piedra solo se ilumina cuando encuentras la suma correcta.' },
    { id: 'escena-7', speaker: 'Luna', portrait: 'luna', illustration: '➕', text: 'Podemos separar los números por centenas, decenas y unidades para calcular con cuidado.' },
  ],
}

const options = (values) => values.map(([id, text]) => ({ id, text }))
export const questions = [
  { id: 'pregunta-multi-1', levelId: 'nivel-2-1', prompt: 'Hay 4 cestas con 6 bayas en cada una. ¿Cuántas bayas hay en total?', explanation: '4 grupos de 6: 6 + 6 + 6 + 6 = 24, es decir, 4 × 6 = 24.', options: options([['a', '10'], ['b', '20'], ['c', '24'], ['d', '46']]), correctOptionId: 'c' },
  { id: 'pregunta-multi-2', levelId: 'nivel-2-1', prompt: '¿Qué multiplicación representa 3 grupos de 8 estrellas?', explanation: 'Tres grupos de ocho se representan como 3 × 8 = 24.', options: options([['a', '3 × 8 = 24'], ['b', '3 + 8 = 24'], ['c', '8 − 3 = 5'], ['d', '8 ÷ 3 = 24']]), correctOptionId: 'a' },
  { id: 'pregunta-multi-3', levelId: 'nivel-2-1', prompt: 'Una araña tiene 8 patas. ¿Cuántas patas tienen 5 arañas?', explanation: '5 grupos de 8 patas: 5 × 8 = 40.', options: options([['a', '13'], ['b', '35'], ['c', '40'], ['d', '58']]), correctOptionId: 'c' },
  { id: 'pregunta-valor-1', levelId: 'nivel-1-1', prompt: '¿Qué valor representa el 4 en el número 3 482?', explanation: 'El 4 está en la posición de las centenas, por eso representa 400.', options: options([['a', '4'], ['b', '40'], ['c', '400'], ['d', '4 000']]), correctOptionId: 'c' },
  { id: 'pregunta-valor-2', levelId: 'nivel-1-1', prompt: '¿Cuál es la descomposición de 2 135?', explanation: '2 135 = 2 000 + 100 + 30 + 5.', options: options([['a', '2 000 + 100 + 30 + 5'], ['b', '200 + 10 + 3 + 5'], ['c', '2 000 + 130 + 5'], ['d', '2 100 + 35']]), correctOptionId: 'a' },
  { id: 'pregunta-valor-3', levelId: 'nivel-1-1', prompt: '¿Qué número se forma con 5 centenas, 2 decenas y 7 unidades?', explanation: '5 centenas son 500, 2 decenas son 20 y 7 unidades: 527.', options: options([['a', '572'], ['b', '527'], ['c', '257'], ['d', '5 027']]), correctOptionId: 'b' },
  { id: 'pregunta-suma-1', levelId: 'nivel-1-2', prompt: '¿Cuánto es 245 + 130?', explanation: '245 + 100 = 345; al sumar 30 obtenemos 375.', options: options([['a', '365'], ['b', '375'], ['c', '385'], ['d', '275']]), correctOptionId: 'b' },
  { id: 'pregunta-suma-2', levelId: 'nivel-1-2', prompt: 'El puente mide 500 pasos. Ya avanzaste 180. ¿Cuántos faltan?', explanation: '500 − 180 = 320 pasos.', options: options([['a', '320'], ['b', '380'], ['c', '420'], ['d', '680']]), correctOptionId: 'a' },
  { id: 'pregunta-suma-3', levelId: 'nivel-1-2', prompt: '¿Qué expresión es igual a 340 + 250?', explanation: '340 + 250 = 590.', options: options([['a', '500'], ['b', '580'], ['c', '590'], ['d', '690']]), correctOptionId: 'c' },
  { id: 'pregunta-patron-1', levelId: 'practica-patrones', prompt: '¿Qué número continúa la secuencia 5, 10, 15, 20, ...?', explanation: 'La secuencia aumenta de 5 en 5. Después de 20 viene 25.', options: options([['a', '21'], ['b', '24'], ['c', '25'], ['d', '30']]), correctOptionId: 'c' },
  { id: 'pregunta-patron-2', levelId: 'practica-patrones', prompt: 'Una secuencia comienza en 3 y suma 4 cada vez. ¿Cuál es el tercer número?', explanation: '3, 7, 11: el tercer número es 11.', options: options([['a', '7'], ['b', '10'], ['c', '11'], ['d', '12']]), correctOptionId: 'c' },
  { id: 'pregunta-patron-3', levelId: 'practica-patrones', prompt: '¿Qué regla sigue 2, 4, 8, 16, ...?', explanation: 'Cada número es el doble del anterior.', options: options([['a', 'Sumar 2'], ['b', 'Sumar 4'], ['c', 'Duplicar'], ['d', 'Restar 2']]), correctOptionId: 'c' },
  { id: 'pregunta-figuras-1', levelId: 'practica-figuras', prompt: '¿Cuántos lados tiene un hexágono?', explanation: 'El prefijo hexa- indica seis: un hexágono tiene 6 lados.', options: options([['a', '5'], ['b', '6'], ['c', '7'], ['d', '8']]), correctOptionId: 'b' },
  { id: 'pregunta-figuras-2', levelId: 'practica-figuras', prompt: '¿Qué figura tiene cuatro lados iguales y cuatro ángulos rectos?', explanation: 'El cuadrado tiene cuatro lados iguales y cuatro ángulos rectos.', options: options([['a', 'Triángulo'], ['b', 'Rectángulo'], ['c', 'Cuadrado'], ['d', 'Pentágono']]), correctOptionId: 'c' },
  { id: 'pregunta-figuras-3', levelId: 'practica-figuras', prompt: '¿Cuántos vértices tiene un triángulo?', explanation: 'Los tres lados del triángulo se encuentran en tres vértices.', options: options([['a', '2'], ['b', '3'], ['c', '4'], ['d', '6']]), correctOptionId: 'b' },
  { id: 'pregunta-medida-1', levelId: 'practica-medidas', prompt: '¿Cuántos centímetros hay en 1 metro?', explanation: 'Un metro equivale a 100 centímetros.', options: options([['a', '10'], ['b', '50'], ['c', '100'], ['d', '1 000']]), correctOptionId: 'c' },
  { id: 'pregunta-medida-2', levelId: 'practica-medidas', prompt: 'Una película empieza a las 15:00 y dura 2 horas. ¿A qué hora termina?', explanation: '15:00 más 2 horas son las 17:00.', options: options([['a', '16:00'], ['b', '17:00'], ['c', '17:30'], ['d', '18:00']]), correctOptionId: 'b' },
  { id: 'pregunta-medida-3', levelId: 'practica-medidas', prompt: '¿Qué unidad es más adecuada para medir el largo de una sala?', explanation: 'Los metros son adecuados para medir el largo de una sala.', options: options([['a', 'Milímetros'], ['b', 'Centímetros'], ['c', 'Metros'], ['d', 'Kilómetros']]), correctOptionId: 'c' },
  { id: 'pregunta-datos-1', levelId: 'practica-datos-azar', prompt: 'En una bolsa hay 3 fichas rojas y 1 azul. ¿Qué color es más probable sacar?', explanation: 'Hay más fichas rojas que azules, así que es más probable sacar una roja.', options: options([['a', 'Roja'], ['b', 'Azul'], ['c', 'Ambos igual'], ['d', 'Ninguno']]), correctOptionId: 'a' },
  { id: 'pregunta-datos-2', levelId: 'practica-datos-azar', prompt: '¿Cuál es la moda de 2, 3, 3, 4, 5?', explanation: 'El 3 aparece más veces que los demás valores.', options: options([['a', '2'], ['b', '3'], ['c', '4'], ['d', '5']]), correctOptionId: 'b' },
  { id: 'pregunta-datos-3', levelId: 'practica-datos-azar', prompt: 'Al lanzar una moneda, ¿cuáles son los posibles resultados?', explanation: 'Una moneda puede caer en cara o sello.', options: options([['a', '1 o 2'], ['b', 'Cara o sello'], ['c', 'Rojo o azul'], ['d', 'Solo cara']]), correctOptionId: 'b' },
]

export const enemies = [
  { id: 'enemigo-1', levelId: 'nivel-2-1', name: 'Trol de las tablas', icon: '👹', portraitId: 'trol', health: 100 },
  { id: 'enemigo-2', levelId: 'nivel-1-1', name: 'Gólem de piedra', icon: '🗿', portraitId: 'golem', health: 100 },
  { id: 'enemigo-arena', levelId: 'practica', name: 'Guardián de la arena', icon: '🌀', health: 100 },
]

export const practiceCategories = [
  { id: 'numeros', name: 'Números y operaciones', icon: '🔢', description: 'Explora cantidades, cálculo y estrategias.', topics: [
    { id: 'multiplicacion', name: 'Multiplicación', description: 'Resuelve problemas con grupos iguales.', difficulty: QUESTION_DIFFICULTIES.MEDIUM, questionCount: 3, reward: { id: 'r-multi', experience: 60, tokens: 25 }, levelId: 'nivel-2-1' },
    { id: 'valor-posicional', name: 'Valor posicional', description: 'Descubre el valor de cada cifra.', difficulty: QUESTION_DIFFICULTIES.EASY, questionCount: 3, reward: { id: 'r-valor', experience: 50, tokens: 20 }, levelId: 'nivel-1-1' },
  ] },
  { id: 'algebra', name: 'Patrones y álgebra', icon: '🧩', description: 'Encuentra reglas y continúa secuencias.', topics: [{ id: 'patrones', name: 'Patrones numéricos', description: 'Reconoce reglas en secuencias.', difficulty: QUESTION_DIFFICULTIES.MEDIUM, questionCount: 3, reward: { id: 'r-pattern', experience: 50, tokens: 20 }, levelId: 'practica-patrones' }] },
  { id: 'geometria', name: 'Geometría', icon: '📐', description: 'Observa figuras, formas y espacio.', topics: [{ id: 'figuras', name: 'Figuras y formas', description: 'Explora características geométricas.', difficulty: QUESTION_DIFFICULTIES.EASY, questionCount: 3, reward: { id: 'r-geo', experience: 50, tokens: 20 }, levelId: 'practica-figuras' }] },
  { id: 'medicion', name: 'Medición', icon: '⏳', description: 'Mide longitudes, tiempos y capacidades.', topics: [{ id: 'medidas', name: 'Medidas cotidianas', description: 'Compara medidas en situaciones reales.', difficulty: QUESTION_DIFFICULTIES.MEDIUM, questionCount: 3, reward: { id: 'r-measure', experience: 50, tokens: 20 }, levelId: 'practica-medidas' }] },
  { id: 'datos', name: 'Datos y probabilidades', icon: '📊', description: 'Organiza información y anticipa eventos.', topics: [{ id: 'datos-azar', name: 'Datos y azar', description: 'Interpreta resultados y posibilidades.', difficulty: QUESTION_DIFFICULTIES.EASY, questionCount: 3, reward: { id: 'r-data', experience: 50, tokens: 20 }, levelId: 'practica-datos-azar' }] },
]

export const battleRewards = { experience: 100, tokens: 45 }
