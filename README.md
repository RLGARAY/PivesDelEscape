# 🔑 Pives del Escape — Web de Reseñas de Escape Rooms

Web del equipo **Pives del Escape** donde recopilamos todas las reseñas de las salas de escape que hemos jugado, con rankings, valoraciones y filtros.

## 🚀 Arrancar en local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173/WebPivesAG/`.

## 📊 Gestión de datos (Google Sheets)

Todos los datos de la web se leen de un **Google Sheets publicado** en formato CSV. No hay base de datos ni backend: el equipo edita el Sheet y la web se actualiza automáticamente.

### Cómo añadir o editar una reseña

1. Abre el [Google Sheet del equipo](https://docs.google.com/spreadsheets/d/e/2PACX-1vQviy_2zVKbzqITVnxTOLb-cxzv8hcQTfI7q95RPk79Hkj6Q2_emI3kSMQGl8G3m1hEfbLvK12zcksm/pubhtml) (o el Sheet original editable si tienes acceso).
2. **Para añadir una sala pendiente**: crea una fila nueva con `Nombre`, `Empresa`, `Ciudad` y `Temáticas`. Deja la columna `Fecha` **vacía** → la web la mostrará automáticamente como pendiente.
3. **Para añadir una reseña (sala jugada)**: rellena la columna `Fecha` con la fecha en que jugasteis, `Superada` (Sí/No), `Reseña` (texto libre) y las columnas de valoración (`Ambientación`, `Dificultad`, `Actores`, `Originalidad`, `Puzles`, `GM`, `Tecnología`, `Inmersión`, `Fluidez`).
4. **Para convertir una pendiente en jugada**: simplemente rellena la columna `Fecha` y el resto de campos de reseña.

> **Regla clave**: si la columna `Fecha` está vacía, la sala aparece en "Pendientes". Si tiene fecha, aparece en "Escapes" y "Rankings".

### Columnas del Sheet

| # | Columna | Descripción |
|---|---------|-------------|
| 1 | `Nombre` | Nombre del escape room |
| 2 | `Empresa` | Empresa / local |
| 3 | `Ciudad` | Ciudad donde se ubica |
| 4 | `Temáticas` | Puede tener varias separadas por comas (ej. "Terror, Aventura") |
| 5 | `Fecha` | Fecha en que se jugó. **Vacía = pendiente** |
| 6 | `Superada` | Sí / No |
| 7 | `Reseña` | Texto de la reseña |
| 8–16 | Valoraciones | `Ambientación`, `Dificultad`, `Actores`, `Originalidad`, `Puzles`, `GM`, `Tecnología`, `Inmersión`, `Fluidez` |

### Sobre la URL de exportación CSV

La web lee los datos desde esta URL:

```
https://docs.google.com/spreadsheets/d/e/2PACX-1vQviy_2zVKbzqITVnxTOLb-cxzv8hcQTfI7q95RPk79Hkj6Q2_emI3kSMQGl8G3m1hEfbLvK12zcksm/pub?gid=1189572995&single=true&output=csv
```

Esta URL se genera al hacer **"Archivo → Compartir → Publicar en la web"** en Google Sheets:
- Se selecciona la pestaña específica (no todo el documento)
- Se elige formato **CSV**
- Se activa **"Publicar automáticamente cuando se realicen cambios"**

**¿Por qué `/pub?...&output=csv` y no la URL de compartir normal?**
La URL de "Compartir" (`/edit?...`) requiere autenticación. La URL de "Publicar en la web" (`/pub?...`) es pública y devuelve los datos en formato CSV plano, que es lo que la web necesita para funcionar sin backend.

**Si cambia el `gid` (ID de pestaña)**:
Si creas una pestaña nueva o cambias la que está publicada:
1. Ve a "Archivo → Compartir → Publicar en la web"
2. Selecciona la nueva pestaña y formato CSV
3. Copia la nueva URL
4. Actualiza la constante `CSV_URL` en `src/hooks/useEscapeRooms.js`

El `gid` es el identificador numérico de la pestaña (ej. `1189572995`). Cada pestaña del Sheet tiene un `gid` diferente.

## 🌐 Desplegar en GitHub Pages

### Opción 1: Manual con gh-pages

```bash
npm run deploy
```

Esto ejecuta `npm run build` (genera la carpeta `dist/`) y luego `gh-pages -d dist` (publica el contenido en la rama `gh-pages`).

### Opción 2: GitHub Actions (automático)

Si prefieres que se despliegue automáticamente en cada push a `main`:

1. Ve a **Settings → Pages** en tu repositorio de GitHub
2. En **Source**, selecciona **GitHub Actions**
3. Crea el archivo `.github/workflows/deploy.yml` (incluido en el proyecto)
4. Cada push a `main` disparará el build y deploy automáticamente

### Notas sobre el despliegue

- El `base` de Vite está configurado como `/WebPivesAG/` en `vite.config.js`. Si tu repositorio tiene otro nombre, cámbialo ahí.
- Se genera un `404.html` como copia de `index.html` para que React Router funcione correctamente con las rutas del lado del cliente.

## 🛠 Stack técnico

- **React** + **Vite** — framework y bundler
- **Mantine v7** — componentes UI (tema oscuro)
- **Motion** (Framer Motion) — animaciones
- **React Router** — navegación SPA
- **PapaParse** — parseo de CSV
- **Lucide React** — iconos
- **CSS Modules** — estilos con alcance por componente
