// Partidos que transmite La Tribuna. Corre como Netlify Function en /api/partidos.
//
// FUENTE PRINCIPAL: una planilla de Google que tú o tu equipo llenan.
//   Columnas (la primera fila son los títulos, el orden da igual):
//     Fecha       → 06-12-2026, 6/12/2026 o 2026-12-06
//     Hora        → 20:00 (hora de Chile)
//     Partido     → Deportes Copiapó vs Cobreloa   (o cualquier evento: "UFC 310", "GP de Abu Dabi")
//     Competencia → Campeonato Nacional            (opcional)
//     Pantalla    → Pantalla gigante               (opcional)
//     Mesas       → 25                             (opcional: mesas disponibles)
//     Mostrar     → Sí / No                        (opcional: "No" lo oculta sin borrarlo)
//
// Configuración en Netlify > Site configuration > Environment variables:
//   PLANILLA_PARTIDOS_URL = enlace de la planilla publicada como CSV
//                           (Archivo → Compartir → Publicar en la web → CSV), o el enlace normal
//                           de la planilla si está compartida como "Cualquier persona con el enlace".
//   API_FOOTBALL_KEY      = (opcional) suma partidos automáticos de API-Football.
//   PARTIDOS_DIAS         = (opcional) días hacia adelante para API-Football; 2 en el plan gratis.
//
// Diagnóstico: /api/partidos?debug=1

const TZ = "America/Santiago"
const DIAS_PLANILLA = 21 // se muestran los eventos de las próximas 3 semanas

// ───────────────────────── Utilidades ─────────────────────────

const norm = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim()

// Minutos que la hora de Chile está adelantada (negativo: atrasada) respecto de UTC en el instante t
function offsetChile(t) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).formatToParts(new Date(t)).map((x) => [x.type, x.value]))
  return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - t) / 60000)
}

// Fecha y hora escritas en hora de Chile → Date real (considera horario de verano/invierno)
function horaChile(y, mo, d, h, mi) {
  const base = Date.UTC(y, mo - 1, d, h, mi)
  let t = base - offsetChile(base) * 60000
  const corr = offsetChile(t)
  if (base - corr * 60000 !== t) t = base - corr * 60000
  return new Date(t)
}

function leerFecha(s) {
  s = String(s ?? "").trim()
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (m) return [+m[1], +m[2], +m[3]]
  m = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/)
  if (m) { let y = +m[3]; if (y < 100) y += 2000; return [y, +m[2], +m[1]] }
  return null
}

function leerHora(s) {
  s = norm(s).replace(/\s+/g, " ")
  const m = s.match(/^(\d{1,2})(?:[:.](\d{2}))?(?::\d{2})?\s*(a\.? ?m\.?|p\.? ?m\.?)?\s*(?:hrs?\.?|h)?$/)
  if (!m) return null
  let h = +m[1]; const mi = +(m[2] ?? 0)
  if (m[3]) { const pm = m[3].startsWith("p"); if (h === 12) h = pm ? 12 : 0; else if (pm) h += 12 }
  return h <= 23 && mi <= 59 ? [h, mi] : null
}

function leerCSV(texto) {
  const filas = []; let fila = [], campo = "", comillas = false
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    if (comillas) {
      if (c === '"') { if (texto[i + 1] === '"') { campo += '"'; i++ } else comillas = false } else campo += c
    } else if (c === '"') comillas = true
    else if (c === ",") { fila.push(campo); campo = "" }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++
      fila.push(campo); filas.push(fila); fila = []; campo = ""
    } else campo += c
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila) }
  return filas.filter((f) => f.some((x) => x.trim()))
}

// Acepta el enlace "Publicar en la web (CSV)" o el enlace normal de la planilla
function urlCSV(url) {
  const u = new URL(url)
  if (u.hostname !== "docs.google.com") throw new Error("El enlace debe ser de docs.google.com")
  if (/\/spreadsheets\/d\/e\//.test(u.pathname)) {
    if (!u.searchParams.has("output")) u.searchParams.set("output", "csv")
    return u.toString()
  }
  const id = u.pathname.match(/\/spreadsheets\/d\/([^/]+)/)?.[1]
  if (!id) throw new Error("No reconozco el enlace de la planilla")
  const gid = u.searchParams.get("gid") ?? u.hash.match(/gid=(\d+)/)?.[1] ?? "0"
  return `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`
}

// ───────────────────────── Planilla de Google ─────────────────────────

async function desdePlanilla(url, avisos) {
  const r = await fetch(urlCSV(url), { redirect: "follow" })
  const tipo = r.headers.get("content-type") ?? ""
  if (!r.ok || tipo.includes("text/html")) {
    avisos.push("No pude leer la planilla: publícala en la web como CSV o compártela como \"Cualquier persona con el enlace\".")
    return { ok: false, eventos: [] }
  }
  const [titulos, ...filas] = leerCSV(await r.text())
  if (!titulos) { avisos.push("La planilla está vacía."); return { ok: true, eventos: [] } }
  const col = (...nombres) => titulos.findIndex((t) => nombres.includes(norm(t)))
  const c = {
    fecha: col("fecha", "dia"), hora: col("hora", "horario"), partido: col("partido", "evento", "titulo"),
    competencia: col("competencia", "torneo", "liga"), pantalla: col("pantalla", "lugar"),
    mesas: col("mesas", "cupos", "mesas disponibles"), mostrar: col("mostrar", "visible", "publicar"),
  }
  if (c.fecha < 0 || c.hora < 0 || c.partido < 0) {
    avisos.push("La primera fila de la planilla debe tener al menos las columnas Fecha, Hora y Partido.")
    return { ok: false, eventos: [] }
  }
  const ahora = Date.now(), limite = ahora + DIAS_PLANILLA * 86400000
  const eventos = []
  filas.forEach((f, i) => {
    const celda = (k) => (c[k] >= 0 ? (f[c[k]] ?? "").trim() : "")
    if (!celda("partido")) return
    if (["no", "n", "0", "false", "oculto"].includes(norm(celda("mostrar")))) return
    // Algunas planillas ponen fecha y hora juntas en la columna Fecha ("6/12/2026 20:00:00")
    const [textoFecha, horaEnFecha] = celda("fecha").split(/\s+(?=\d{1,2}:\d{2})/)
    const fe = leerFecha(textoFecha), ho = leerHora(celda("hora") || horaEnFecha || "")
    if (!fe || !ho) { avisos.push(`Fila ${i + 2}: no entiendo la fecha u hora ("${celda("fecha")}" / "${celda("hora")}").`); return }
    const fecha = horaChile(fe[0], fe[1], fe[2], ho[0], ho[1])
    if (+fecha < ahora - 2.5 * 3600000 || +fecha > limite) return
    const mesas = parseInt(celda("mesas"), 10)
    eventos.push({
      titulo: celda("partido"),
      competencia: celda("competencia") || "Transmisión en vivo",
      fecha: fecha.toISOString(),
      pantalla: celda("pantalla") || "Pantallas del local",
      ...(Number.isFinite(mesas) ? { cupos: mesas } : {}),
    })
  })
  return { ok: true, eventos }
}

// ───────────────────────── API-Football (opcional) ─────────────────────────

const LIGAS = { 1: 60, 9: 55, 34: 55, 13: 45, 2: 40, 265: 35, 11: 25, 266: 20, 267: 20, 140: 20, 39: 20, 135: 10, 78: 8, 3: 8, 10: 0 }
const NOMBRES = { 1: "Copa del Mundo", 9: "Copa América", 34: "Clasificatorias", 13: "Copa Libertadores", 2: "Champions League",
  265: "Campeonato Nacional", 266: "Primera B", 267: "Copa Chile", 11: "Copa Sudamericana", 140: "LaLiga", 39: "Premier League",
  135: "Serie A", 78: "Bundesliga", 3: "Europa League", 10: "Amistoso internacional" }
const EQUIPOS = [
  [/copiap[oó]/i, 70], [/^chile$/i, 60], [/^peru$|^perú$/i, 45], [/^venezuela$/i, 45],
  [/colo.?colo/i, 50], [/universidad de chile/i, 50], [/universidad cat[oó]lica/i, 40], [/cobresal|cobreloa/i, 30],
  [/real madrid|barcelona/i, 30], [/manchester city|liverpool|arsenal|manchester united/i, 15], [/argentina|brazil|brasil/i, 25],
]
const TERMINADO = new Set(["FT", "AET", "PEN", "CANC", "PST", "ABD", "AWD", "WO", "SUSP"])
const fechaISOChile = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d)
const pesoEquipo = (n) => EQUIPOS.reduce((max, [re, p]) => (re.test(n) ? Math.max(max, p) : max), 0)

async function desdeApi(key, avisos) {
  const nDias = Math.min(Math.max(Number(process.env.PARTIDOS_DIAS) || 2, 1), 10)
  const dias = Array.from({ length: nDias }, (_, i) => fechaISOChile(new Date(Date.now() + i * 86400000)))
  const lotes = await Promise.all(dias.map(async (dia) => {
    try {
      const r = await fetch(`https://v3.football.api-sports.io/fixtures?date=${dia}&timezone=${TZ}`, { headers: { "x-apisports-key": key } })
      if (!r.ok) { avisos.push(`API-Football ${dia}: HTTP ${r.status}`); return [] }
      const j = await r.json()
      const e = j.errors && (Array.isArray(j.errors) ? j.errors : Object.values(j.errors))
      if (e?.length) avisos.push(`API-Football ${dia}: ${e.join(" · ")}`)
      return j.response ?? []
    } catch (err) { avisos.push(`API-Football ${dia}: ${err}`); return [] }
  }))
  return lotes.flat()
    .filter((f) => f.league.id in LIGAS && !TERMINADO.has(f.fixture.status.short))
    .map((f) => {
      const puntaje = LIGAS[f.league.id] + Math.max(pesoEquipo(f.teams.home.name), pesoEquipo(f.teams.away.name))
      return { titulo: `${f.teams.home.name} vs ${f.teams.away.name}`, competencia: NOMBRES[f.league.id] ?? f.league.name,
        fecha: f.fixture.date, pantalla: puntaje >= 80 ? "Pantalla gigante · todo el local" : "Pantallas del local", puntaje }
    })
    .filter((p) => p.puntaje >= 30)
    .sort((a, b) => b.puntaje - a.puntaje)
    .slice(0, 6)
    .map(({ puntaje, ...p }) => p)
}

// ───────────────────────── Respuesta ─────────────────────────

export default async (req) => {
  const debug = new URL(req.url).searchParams.has("debug")
  const avisos = []
  const planillaUrl = process.env.PLANILLA_PARTIDOS_URL
  const key = process.env.API_FOOTBALL_KEY

  if (!planillaUrl && !key) {
    return Response.json({ error: "Falta configurar PLANILLA_PARTIDOS_URL en Netlify" }, { status: 503, headers: { "Cache-Control": "no-store" } })
  }

  const [planilla, api] = await Promise.all([
    planillaUrl ? desdePlanilla(planillaUrl, avisos).catch((e) => { avisos.push(`Planilla: ${e.message}`); return { ok: false, eventos: [] } }) : { ok: true, eventos: [] },
    key ? desdeApi(key, avisos) : [],
  ])

  // La planilla manda: si un partido de la API ya está en la planilla (mismo día y equipos), se omite.
  const clave = (e) => norm(e.titulo).replace(/[^a-z0-9]/g, "") + fechaISOChile(new Date(e.fecha))
  const enPlanilla = new Set(planilla.eventos.map(clave))
  const partidos = [...planilla.eventos, ...api.filter((e) => !enPlanilla.has(clave(e)))]
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))

  if (debug) {
    return Response.json({ fuentes: { planilla: !!planillaUrl, apiFootball: !!key }, avisos, partidos },
      { headers: { "Cache-Control": "no-store" } })
  }
  if (planillaUrl && !planilla.ok) {
    return Response.json({ error: "No se pudo leer la planilla", avisos }, { status: 502, headers: { "Cache-Control": "no-store" } })
  }
  // Caché de 5 minutos: lo que cambies en la planilla aparece en la web en unos minutos.
  return Response.json(partidos, {
    headers: { "Cache-Control": "public, max-age=60", "Netlify-CDN-Cache-Control": "public, s-maxage=300, stale-while-revalidate=600", "Netlify-Vary": "query" },
  })
}

export const config = { path: "/api/partidos" }
