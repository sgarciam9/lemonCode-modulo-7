#  Módulo 7

## Características

- ✅ Listado de **Personajes**, **Lugares** y **Episodios**
- ✅ Vista detalle de cada entidad
- ✅ **Búsqueda** por nombre en todas las secciones
- ✅ **Paginación** funcional
- ✅ Editor de "mejor frase" para personajes (servidor local)
- ✅ Navegación con tabs entre secciones

## Tecnologías

- React 18 + TypeScript
- Vite
- React Router 6
- Axios
- Express (servidor mock)

## Instalación

```bash
npm install
```

## Ejecución

### Con Servidor Local (permite editar bestSentence)

```bash
# Terminal 1 - Servidor backend
npm run server

# Terminal 2 - Aplicación frontend  
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

### Con API Real de Rick & Morty

1. Edita `src/core/api/character.api.ts`
2. Cambia `USE_LOCAL_SERVER = false`
3. Ejecuta `npm run dev`

> ⚠️ Con API real no podrás editar bestSentence

## Rutas

- `/character-collection` - Listado de personajes
- `/character/:id` - Detalle de personaje
- `/location-collection` - Listado de lugares
- `/location/:id` - Detalle de lugar
- `/episode-collection` - Listado de episodios
- `/episode/:id` - Detalle de episodio


### Endpoints
- `GET /api/character?page=1&name=rick` - Lista con búsqueda
- `GET /api/character/:id` - Detalle
- `PUT /api/character/:id` - Actualizar

## Comandos

```bash
npm run dev       # Desarrollo
npm run server    # Servidor mock
npm run build     # Build producción
npm run preview   # Preview build
```
