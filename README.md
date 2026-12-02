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
| Partidos automáticos (equipos y competencias con prioridad) | `netlify/functions/partidos.mjs` |

Al guardar un cambio en GitHub, Netlify vuelve a publicar el sitio solo.

## Partidos automáticos

`netlify/functions/partidos.mjs` consulta API-Football una vez cada 6 horas. Toma los partidos de hoy y mañana (o de los próximos 7 días con plan pagado y `PARTIDOS_DIAS=7`), les da un puntaje según la competencia y los equipos (Deportes Copiapó primero) y muestra los 6 más importantes. Si la API no responde, se muestran los partidos de `src/data.ts`.

Para activarlo:

1. Crea una cuenta gratis en https://dashboard.api-football.com y copia tu API key.
2. En Netlify: **Site configuration → Environment variables → Add a variable**, con nombre `API_FOOTBALL_KEY` y tu clave como valor.
3. Vuelve a publicar: **Deploys → Trigger deploy**.
4. Comprueba que funciona abriendo `https://TU-SITIO.netlify.app/api/partidos`: debe mostrar una lista de partidos.

## Publicar en Netlify (una sola vez)

1. En https://app.netlify.com elige **Add new site → Import an existing project → GitHub** y selecciona este repositorio.
2. Netlify lee `netlify.toml` solo (comando `npm run build`, carpeta `dist`). Presiona **Deploy**.
3. Opcional: en **Domain management** conecta tu dominio, por ejemplo `latribuna.cl`.

## Desarrollo local

```bash
npm install
npm run dev
```
