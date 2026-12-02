// Partidos destacados de la semana, automáticos.
// Corre como Netlify Function en /api/partidos. Consulta API-Football (api-sports.io)
// y elige los partidos más relevantes para La Tribuna en los próximos 7 días.
//
// Configuración (Netlify > Site configuration > Environment variables):
//   API_FOOTBALL_KEY = tu clave de https://dashboard.api-football.com (plan gratis: 100 consultas/día)
//   PARTIDOS_DIAS    = cuántos días hacia adelante consultar (opcional; 2 por defecto, que es lo que
//                      permite el plan gratis; con plan pagado usa 7)
//
// La respuesta queda en caché 3 horas (15 min si hubo error): unas 56 consultas al día como máximo.

const TZ = "America/Santiago"

// Competencias que nos interesan y cuánto pesan (IDs de API-Football; verificables en el dashboard).
const LIGAS = {
  1: 60,   // Copa del Mundo
  9: 55,   // Copa América
  34: 55,  // Clasificatorias Sudamericanas
  13: 45,  // Copa Libertadores
  2: 40,   // Champions League
  265: 35, // Primera División de Chile
  11: 25,  // Copa Sudamericana
  266: 20, // Primera B de Chile (por si Deportes Copiapó juega ahí; verificar ID)
  267: 20, // Copa Chile (verificar ID)
  140: 20, // LaLiga
  39: 20,  // Premier League
  135: 10, // Serie A
  78: 8,   // Bundesliga
  3: 8,    // Europa League
  10: 0,   // Amistosos internacionales (solo si juega un equipo de la lista de abajo)
}

// Equipos que la hinchada de La Tribuna quiere ver (se buscan por nombre).
const EQUIPOS = [
  [/^chile$/i, 60], [/^peru$|^perú$/i, 45], [/^venezuela$/i, 45],
  [/copiap[oó]/i, 70], // Deportes Copiapó: el equipo de casa, siempre arriba
  [/colo.?colo/i, 50], [/universidad de chile/i, 50], [/universidad cat[oó]lica/i, 40],
  [/cobresal|cobreloa/i, 30],
  [/real madrid|barcelona/i, 30], [/manchester city|liverpool|arsenal|manchester united/i, 15],
  [/argentina|brazil|brasil/i, 25],
]

// Nombre en español para mostrar
const NOMBRES = { 1: "Copa del Mundo", 9: "Copa América", 34: "Clasificatorias", 13: "Copa Libertadores", 2: "Champions League",
  265: "Campeonato Nacional", 266: "Primera B", 267: "Copa Chile", 11: "Copa Sudamericana", 140: "LaLiga", 39: "Premier League", 135: "Serie A", 78: "Bundesliga",
  3: "Europa League", 10: "Amistoso internacional" }

const MINIMO = 30      // puntaje mínimo para aparecer
const CANTIDAD = 6     // máximo de partidos a mostrar
const TERMINADO = new Set(["FT", "AET", "PEN", "CANC", "PST", "ABD", "AWD", "WO", "SUSP"])

const fechaChile = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d) // YYYY-MM-DD

const pesoEquipo = (nombre) => EQUIPOS.reduce((max, [re, p]) => (re.test(nombre) ? Math.max(max, p) : max), 0)

// Uso: /api/partidos            → lista de partidos (lo que usa la web)
//      /api/partidos?debug=1    → diagnóstico: errores de la API, consultas restantes, etc.
export default async (req) => {
  const debug = new URL(req.url).searchParams.has("debug")
  const key = process.env.API_FOOTBALL_KEY
  if (!key) return Response.json({ error: "Falta API_FOOTBALL_KEY en Netlify" }, { status: 503, headers: { "Cache-Control": "no-store" } })

  const errores = []
  let restantes = null
  // El plan gratis de API-Football solo permite hoy y mañana. Con un plan pagado,
  // agrega en Netlify la variable PARTIDOS_DIAS = 7 para ver la semana completa.
  const nDias = Math.min(Math.max(Number(process.env.PARTIDOS_DIAS) || 2, 1), 10)
  const dias = Array.from({ length: nDias }, (_, i) => fechaChile(new Date(Date.now() + i * 86400000)))
  const respuestas = await Promise.all(dias.map(async (dia) => {
    try {
      const r = await fetch(`https://v3.football.api-sports.io/fixtures?date=${dia}&timezone=${TZ}`, { headers: { "x-apisports-key": key } })
      restantes = r.headers.get("x-ratelimit-requests-remaining") ?? restantes
      if (!r.ok) { errores.push({ dia, error: `HTTP ${r.status}` }); return [] }
      const j = await r.json()
      // La API responde 200 aunque haya errores (clave inválida, límite diario, fecha fuera del plan…)
      const e = j.errors && (Array.isArray(j.errors) ? j.errors : Object.values(j.errors))
      if (e && e.length) errores.push({ dia, error: e.join(" · ") })
      return j.response ?? []
    } catch (err) {
      errores.push({ dia, error: String(err) }); return []
    }
  }))

  const todos = respuestas.flat()
  const partidos = todos
    .filter((f) => f.league.id in LIGAS && !TERMINADO.has(f.fixture.status.short))
    .map((f) => {
      const puntaje = LIGAS[f.league.id] + Math.max(pesoEquipo(f.teams.home.name), pesoEquipo(f.teams.away.name))
      return {
        titulo: `${f.teams.home.name} vs ${f.teams.away.name}`,
        competencia: NOMBRES[f.league.id] ?? f.league.name,
        fecha: f.fixture.date,
        pantalla: puntaje >= 80 ? "Pantalla gigante · todo el local" : "Pantallas del local",
        puntaje,
      }
    })
    .filter((p) => p.puntaje >= MINIMO)
    .sort((a, b) => b.puntaje - a.puntaje)
    .slice(0, CANTIDAD)
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))

  if (debug) {
    return Response.json({ dias, errores, consultasRestantesHoy: restantes, partidosRecibidos: todos.length, partidosElegidos: partidos },
      { headers: { "Cache-Control": "no-store" } })
  }

  // Si algo falló o no hay partidos, se guarda en caché solo 15 minutos para reintentar pronto.
  const corto = errores.length > 0 || partidos.length === 0
  return Response.json(partidos, {
    headers: {
      "Cache-Control": "public, max-age=300",
      "Netlify-CDN-Cache-Control": corto ? "public, s-maxage=900" : "public, s-maxage=10800, stale-while-revalidate=3600",
      "Netlify-Vary": "query",
    },
  })
}

export const config = { path: "/api/partidos" }
