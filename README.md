# La Tribuna by Ají Rocoto — sitio web

Coffee & Restobar · Rodríguez #775, Copiapó.

Hecho con React + Vite + Tailwind, con componentes adaptados de 21st.dev (Shader Hero y Event Countdown Card).

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Carta de cocina | `src/carta.ts` |
| Carta de bar y cócteles | `src/bar.ts` |
| Dirección, WhatsApp, horario, historia, platos destacados, partidos de respaldo y manuales | `src/data.ts` |
| Fotos y logo | `src/assets/` |
| Partidos | Planilla de Google (ver abajo); la lógica está en `netlify/functions/partidos.mjs` |

Al guardar un cambio en GitHub, Netlify vuelve a publicar el sitio solo.

## Partidos (planilla de Google)

Los partidos que aparecen en la web salen de una **planilla de Google**. La llenas tú o tu equipo, y la web la lee sola (los cambios se ven en unos 5 minutos).

### Columnas

La primera fila son los títulos (el orden da igual). Hay un ejemplo en `plantillas/partidos.csv`.

| Columna | Obligatoria | Ejemplo |
| --- | --- | --- |
| Fecha | Sí | `06-12-2026` |
| Hora | Sí | `20:00` (hora de Chile) |
| Partido | Sí | `Deportes Copiapó vs Cobreloa` (también sirve para UFC, F1, etc.) |
| Competencia | No | `Campeonato Nacional` |
| Pantalla | No | `Pantalla gigante · todo el local` |
| Mesas | No | `25` (mesas disponibles) |
| Mostrar | No | `No` para ocultar una fila sin borrarla |

- Si el título lleva " vs ", la tarjeta muestra los dos equipos enfrentados.
- Se muestran los eventos de las próximas 3 semanas, ordenados por fecha. Los que ya pasaron se ocultan solos.

### Configuración (una sola vez)

1. Crea una planilla en Google Sheets e importa `plantillas/partidos.csv` (**Archivo → Importar → Subir**), o escribe los títulos a mano.
2. **Archivo → Compartir → Publicar en la web**: elige la hoja, formato **Valores separados por comas (.csv)** y presiona **Publicar**. Copia el enlace.
3. En Netlify: **Site configuration → Environment variables → Add a variable**, con nombre `PLANILLA_PARTIDOS_URL` y el enlace como valor.
4. **Deploys → Trigger deploy**.
5. Comprueba que funciona en `https://latribuna-oficial.cl/api/partidos?debug=1`: en `partidos` deben aparecer los de la planilla, y en `avisos` cualquier fila con errores.

### API-Football (opcional)

Si algún día tienes una cuenta activa de API-Football, agrega `API_FOOTBALL_KEY` en Netlify: la web sumará partidos automáticos (Deportes Copiapó primero) a los de la planilla. Si un partido ya está en la planilla, no se repite. Con plan pagado, agrega también `PARTIDOS_DIAS = 7`.

## Publicar en Netlify (una sola vez)

1. En https://app.netlify.com elige **Add new site → Import an existing project → GitHub** y selecciona este repositorio.
2. Netlify lee `netlify.toml` solo (comando `npm run build`, carpeta `dist`). Presiona **Deploy**.
3. Opcional: en **Domain management** conecta tu dominio, por ejemplo `latribuna.cl`.

## Desarrollo local

```bash
npm install
npm run dev
```
