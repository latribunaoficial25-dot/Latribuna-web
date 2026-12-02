// Partidos destacados de la semana, automáticos.
// Corre como Netlify Function en /api/partidos. Consulta API-Football (api-sports.io)
// y elige los partidos más relevantes para La Tribuna en los próximos 7 días.
//
// Configuración (Netlify > Site configuration > Environment variables):
//   API_FOOTBALL_KEY = tu clave de https://dashboard.api-football.com (plan gratis: 100 consultas/día)
//
// La respuesta queda en caché 6 horas, así que se usan ~28 consultas al día como máximo.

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

export default async () => {
  const key = process.env.API_FOOTBALL_KEY
  if (!key) return Response.json({ error: "Falta API_FOOTBALL_KEY" }, { status: 503 })

  const dias = Array.from({ length: 7 }, (_, i) => fechaChile(new Date(Date.now() + i * 86400000)))
  const respuestas = await Promise.all(dias.map(async (dia) => {
    const r = await fetch(`https://v3.football.api-sports.io/fixtures?date=${dia}&timezone=${TZ}`, { headers: { "x-apisports-key": key } })
    if (!r.ok) return []
    const j = await r.json()
    return j.response ?? []
  }))

  const partidos = respuestas.flat()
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

  return Response.json(partidos, {
    headers: {
      "Cache-Control": "public, max-age=600",
      "Netlify-CDN-Cache-Control": "public, s-maxage=21600, stale-while-revalidate=3600",
    },
  })
}

export const config = { path: "/api/partidos" }
