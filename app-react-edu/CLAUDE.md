# PROJECT CONTEXT — RPG Matemático 4° Básico

## 1. Descripción del proyecto

Aplicación web educativa desarrollada en React, orientada al aprendizaje de Matemática de 4° básico y preparación SIMCE Chile.

La experiencia utiliza mecánicas de RPG, exploración de mundos, novela visual y combates por turnos basados en ejercicios matemáticos.

El jugador tiene una cuenta personal, crea un personaje, selecciona una clase, explora una aventura narrativa, resuelve ejercicios y obtiene experiencia (XP) y tokens.

**IMPORTANTE:** Esta primera versión es exclusivamente frontend. Toda la información debe provenir de datos mock estáticos. No implementar llamadas HTTP, APIs, autenticación real ni integración con servicios externos.

Sin embargo, respetar estrictamente la separación de capas para facilitar futuras integraciones.

## 2. Arquitectura

Utilizar arquitectura por capas:

```text
src/
├── domain/
│   ├── entities/
│   ├── enums/
│   └── repositories/
│
├── application/
│   ├── use-cases/
│   └── interfaces/
│
├── infrastructure/
│   ├── mock/
│   │   ├── data/
│   │   └── repositories/
│   └── adapters/
│
├── presentation/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── hooks/
│   └── styles/
│
├── routes/
└── main/
```

### Responsabilidades

- **Domain:** entidades, modelos, enumeraciones y contratos de repositorios.
- **Application:** casos de uso y coordinación de operaciones.
- **Infrastructure:** implementaciones mock de repositorios y datos estáticos.
- **Presentation:** pantallas, componentes, navegación y presentación visual.
- **Routes:** definición de rutas y protección visual de navegación.
- **Main:** configuración e inicialización de la aplicación.

Reglas:
- Los componentes React no deben importar directamente datos mock.
- Las páginas deben obtener información mediante hooks o casos de uso.
- Los casos de uso deben depender de interfaces, no de implementaciones concretas.
- Infrastructure implementa los contratos definidos en Domain.
- No introducir lógica de negocio dentro de los componentes visuales.
- Mantener los modelos independientes de React.

## 3. Navegación y pantallas

Implementar las siguientes pantallas:

### A. Login / Registro

Ruta: `/login`

Mostrar:
- Logo y nombre del juego.
- Campo de usuario o correo.
- Campo de contraseña.
- Botón Iniciar sesión.
- Botón Crear cuenta.

Para el MVP, utilizar autenticación simulada y permitir ingresar con datos de prueba.

### B. Creación de personaje

Ruta: `/character/create`

Mostrar:
- Campo nombre del personaje.
- Selector de clase: Guerrero, Maga, Sacerdote y Cazadora.
- Selector visual de apariencia.
- Vista previa del personaje.
- Botón Confirmar personaje.

Al confirmar, establecer el personaje mock como personaje activo.

### C. Pantalla principal (Hub)

Ruta: `/home`

Mostrar:
- Retrato e identidad del personaje.
- Nombre y clase.
- Nivel.
- Experiencia actual y barra de progreso.
- Tokens disponibles.
- Misión actual.
- Progreso general de la aventura.
- Accesos a las secciones principales.

Botones:
- Continuar aventura.
- Mapa.
- Historia.
- Arena.
- Tienda.
- Perfil.

### D. Mapa de progreso

Ruta: `/world-map`

Representar el mundo como un mapa fantástico con seis capítulos:

1. La caída del Reino.
2. El Bosque de los Enigmas.
3. La Ciudad Imposible.
4. La Torre del Tiempo.
5. El Observatorio del Destino.
6. El Desafío Final.

Cada capítulo debe mostrar:
- Nombre y descripción.
- Contenidos matemáticos asociados.
- Progreso.
- Niveles disponibles.
- Niveles completados.
- Niveles bloqueados.

Al seleccionar un capítulo, mostrar sus niveles.

Cada nivel debe mostrar:
- Nombre.
- Objetivo de aprendizaje.
- Contenido matemático.
- Estado.
- Recompensa estimada.

Botones:
- Seleccionar capítulo.
- Iniciar nivel.
- Volver al Hub.

La progresión debe representarse visualmente, pero los estados pueden ser estáticos para esta primera versión.

### E. Historia / Contenido matemático

Ruta: `/story/:chapterId/:levelId`

Interfaz de novela visual.

Mostrar:
- Fondo ilustrado.
- Retrato del personaje que habla.
- Nombre del personaje.
- Cuadro de diálogo.
- Texto narrativo.
- Contenido matemático integrado en la historia.
- Fórmulas, ejemplos e ilustraciones cuando corresponda.
- Indicador de progreso.

Botones:
- Continuar diálogo.
- Diálogo anterior.
- Saltar introducción.
- Comenzar desafío.

La información narrativa debe cargarse desde los datos mock asociados al capítulo y nivel.

### F. Combate matemático

Ruta: `/battle/:levelId`

Interfaz RPG por turnos.

Mostrar:
- Personaje del jugador.
- Enemigo.
- Barra de vida de ambos.
- Indicador de turno.
- Pregunta matemática.
- Cuatro alternativas de respuesta.
- Poder especial disponible.
- Contador de preguntas.

Botones:
- Seleccionar alternativa A, B, C o D.
- Utilizar poder especial.
- Continuar después de la respuesta.

Comportamiento visual:
- Respuesta correcta: animación de ataque y reducción de vida del enemigo.
- Respuesta incorrecta: contraataque y retroalimentación matemática.
- Victoria: mostrar XP y tokens obtenidos.
- Derrota: mostrar resultado y opción de reintentar.

Las preguntas y respuestas deben provenir de datos mock.

### G. Arena de práctica

Ruta: `/arena`

La Arena permite practicar contenidos matemáticos libremente y conseguir tokens.

Mostrar categorías:

- Números y operaciones.
- Patrones y álgebra.
- Geometría.
- Medición.
- Datos y probabilidades.

Al seleccionar una categoría, mostrar sus contenidos específicos.

Cada contenido debe mostrar:
- Nombre.
- Descripción.
- Dificultad.
- Cantidad de ejercicios disponibles.
- Recompensa estimada.

Botones:
- Seleccionar contenido.
- Iniciar práctica.
- Volver a categorías.

La práctica utiliza la misma interfaz de combate, pero funciona independientemente del avance narrativo.

### H. Tienda

Ruta: `/shop`

Tienda dedicada exclusivamente a la compra de habilidades de clase.

Mostrar:
- Balance actual de tokens.
- Selector de clases: Guerrero, Maga, Sacerdote y Cazadora.
- Clase actualmente seleccionada.
- Dos habilidades exclusivas de la clase seleccionada.

Cada habilidad debe mostrar:
- Nombre.
- Ilustración o icono.
- Descripción.
- Efecto durante el combate.
- Precio en tokens.
- Estado: disponible o adquirida.

Botones:
- Seleccionar clase.
- Comprar habilidad.
- Volver al Hub.

IMPORTANTE:
La tienda muestra exclusivamente las dos habilidades de la clase seleccionada. Las habilidades se compran individualmente utilizando tokens.

No implementar objetos, equipamiento, consumibles ni cosméticos.

### I. Perfil del personaje

Ruta: `/profile`

Mostrar:
- Retrato del personaje.
- Nombre y clase.
- Nivel y experiencia.
- Tokens.
- Habilidades adquiridas.
- Capítulos completados.
- Batallas ganadas.
- Estadísticas de aprendizaje por eje matemático.
- Progreso general.

Botones:
- Volver al Hub.
- Ver mapa.
- Editar apariencia (solo si está implementada en el MVP).

## 4. Modelos principales

Definir entidades independientes de la interfaz:

- User
- PlayerCharacter
- CharacterClass
- ClassAbility
- PlayerStatistics
- Chapter
- Level
- LearningObjective
- StoryScene
- Dialogue
- MathQuestion
- AnswerOption
- Enemy
- Battle
- PracticeCategory
- Reward

Los modelos deben contemplar identificadores estables y relaciones entre entidades.

### Clases y habilidades

Cada clase tiene exactamente dos habilidades exclusivas:

- Guerrero: 50/50 y segunda habilidad exclusiva.
- Maga: dos habilidades exclusivas.
- Sacerdote: dos habilidades exclusivas.
- Cazadora: dos habilidades exclusivas.

Como ejemplo, 50/50 permite eliminar dos alternativas incorrectas durante una pregunta.

Las habilidades deben tener precio, descripción, efecto y estado de adquisición.

### Progresión

El personaje utiliza:
- Level: nivel actual.
- Experience: experiencia acumulada.
- Tokens: moneda virtual.
- CurrentChapter: capítulo actual.
- CurrentLevel: nivel actual de aventura.
- UnlockedAbilities: habilidades adquiridas.

## 5. Datos mock

Crear repositorios mock para:

- UserRepository
- CharacterRepository
- WorldRepository
- StoryRepository
- QuestionRepository
- BattleRepository
- ShopRepository
- ProgressRepository

Cada repositorio debe implementar su correspondiente interfaz de dominio.

Los datos estáticos deben ubicarse exclusivamente en:

`infrastructure/mock/data/`

Crear datos de demostración suficientes para navegar por todas las pantallas.

Incluir:
- Un usuario de prueba.
- Un personaje de prueba.
- Cuatro clases.
- Dos habilidades por clase.
- Seis capítulos.
- Algunos niveles por capítulo.
- Escenas narrativas de ejemplo.
- Preguntas matemáticas de ejemplo.
- Enemigos y recompensas.
- Categorías de práctica.

Las operaciones de compra, selección de clase, respuestas, progreso y recompensas deben simularse localmente.

No conectar servicios externos.

## 6. Diseño visual

Estética de RPG fantástico inspirada en JRPG y novelas visuales.

Características:
- Interfaz ilustrada.
- Paneles y marcos de fantasía.
- Personajes estilo anime fantasy.
- Iconografía temática.
- Barras de experiencia y estadísticas.
- Fondos diferentes según región.
- Diálogos visuales.
- Interfaz de combate con alternativas destacadas.

Mantener una identidad visual consistente en todas las pantallas.

Priorizar legibilidad, navegación sencilla y adaptación a escritorio y dispositivos móviles.

Toda la interfaz debe estar en español.

## 7. Reglas de implementación

1. Implementar primero la estructura de navegación y las pantallas.
2. Utilizar datos mock para alimentar toda la interfaz.
3. Respetar la arquitectura por capas.
4. Mantener componentes reutilizables.
5. Separar estado de aplicación y presentación.
6. No duplicar datos entre componentes.
7. No implementar backend ni servicios HTTP.
8. Evitar sobreingeniería y abstracciones innecesarias.
9. Mantener los datos y contratos preparados para futuras implementaciones reales.
10. No introducir funcionalidades fuera del alcance MVP.

## 8. Resultado esperado

Una aplicación React navegable y funcional a nivel frontend, con todas las pantallas principales implementadas, datos mock, navegación entre secciones y simulación de las interacciones principales.

La prioridad es construir una base sólida, visualmente coherente y extensible, sobre la cual posteriormente se incorporarán servicios reales, persistencia, autenticación y lógica de negocio.

**Principio arquitectónico fundamental: los datos pueden ser estáticos, pero las dependencias y responsabilidades deben estar correctamente separadas desde el primer día.**