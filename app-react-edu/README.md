# Reino del Saber

Aplicación educativa frontend para practicar Matemática de 4° básico mediante una aventura RPG. La experiencia utiliza datos mock locales: no hay backend, autenticación real, llamadas HTTP ni servicios externos.

## Requisitos

- Node.js compatible con Vite 8
- npm

## Desarrollo

```sh
npm install
npm run dev
```

Cuenta demo: `luna@aventura.cl` / `aventura`.

```sh
npm run build
npm run lint
```

## Arquitectura

```text
src/
├── domain/                 # Entidades, enumeraciones y contratos de repositorio
├── application/            # Casos de uso e interfaz consultada por presentación
├── infrastructure/mock/    # Datos de demostración y repositorios mock
├── presentation/           # Componentes, layouts, pantallas, hooks y estilos
├── routes/                 # Resolución de rutas de la aplicación
└── main/                   # Composición e inicialización
```

Las pantallas consultan los casos de uso mediante el contexto de presentación. Las implementaciones mock son inyectadas desde `src/main.jsx`; los componentes no importan datos estáticos directamente.
