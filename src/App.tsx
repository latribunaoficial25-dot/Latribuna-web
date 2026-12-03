import { useEffect, useMemo, useRef, useState } from "react"
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion"
import { ArrowRight, AtSign, CheckCircle2, ChevronLeft, ChevronRight, Clock, Gift, Martini, MapPin, Menu, MessageCircle, Search, Star, UtensilsCrossed, X } from "lucide-react"
import { ShaderHero } from "@/components/ui/shader-hero"
import { EventCountdownCard } from "@/components/ui/event-countdown-card"
import { Button } from "@/components/ui/button"
import { carta, type Categoria } from "@/carta"
import { bar } from "@/bar"
import { clp, cocteles, destacados, eventos, eventosManuales, fotos, historia, local, type Evento } from "@/data"
import { cn } from "@/lib/utils"
import logo from "@/assets/logo.webp"

const links = [["#partidos", "Partidos"], ["#destacados", "Destacados"], ["#carta", "Carta"], ["#historia", "Historia"], ["#reservas", "Reservas"]]
const totalPlatos = carta.reduce((n, c) => n + c.items.length, 0)
const hora = (d: Date) => d.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit", hour12: false })
const cuando = (d: Date) => {
  const hoy = new Date(), man = new Date(); man.setDate(hoy.getDate() + 1)
  const dia = d.toDateString() === hoy.toDateString() ? "Hoy" : d.toDateString() === man.toDateString() ? "Mañana" : d.toLocaleDateString("es-CL", { weekday: "long", day: "numeric" })
  return dia.charAt(0).toUpperCase() + dia.slice(1) + " a las " + hora(d) + " h"
}

// Partidos:
// - En el sitio publicado se usan los de /api/partidos (planilla de Google) + los manuales de src/data.ts.
//   Si falla, se muestran solo los manuales (nunca los de ejemplo).
// - En la vista previa o en local (sin /api), se muestran los de ejemplo.
const ordenar = (l: Evento[]) => [...eventosManuales, ...l]
  .filter(e => +e.fecha > Date.now() - 2.5 * 3600_000)
  .sort((a, b) => +a.fecha - +b.fecha).slice(0, 6)
function usePartidos() {
  const [lista, setLista] = useState<Evento[] | null>(null)
  useEffect(() => {
    fetch("/api/partidos")
      .then(r => r.json())
      .then((d: unknown) => {
        if (Array.isArray(d)) setLista(ordenar(d.map(x => ({ ...x, fecha: new Date(x.fecha) }))))
        else setLista(ordenar([]))            // la API respondió con error: solo manuales
      })
      .catch(() => setLista(ordenar(eventos))) // no hay API (vista previa / local): ejemplos
  }, [])
  return lista
}

// Abierto ahora, según la hora de Chile
// ── Fechas y horas en hora de Chile (para reservas) ──
const idEvento = (e: Evento) => e.titulo + "|" + e.fecha.toISOString()
function enChile(d: Date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).map(x => [x.type, x.value]))
  return { fecha: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute) }
}
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`
const aMin = (s: string) => { const [h, m] = s.split(":").map(Number); return h * 60 + (m || 0) }
const diaSemana = (fecha: string) => new Date(fecha + "T12:00").getDay()
const fechaLarga = (fecha: string) => new Date(fecha + "T12:00").toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" })

// Ventana en la que se puede reservar: con partido, de 2 h antes del inicio hasta 90 min después
// (dentro del horario del local); sin partido, desde la apertura hasta 1 h antes del cierre.
function ventanaReserva(fecha: string, evento?: Evento): { desde: number; hasta: number } | null {
  const rango = local.horasPorDia[diaSemana(fecha)]
  const abre = rango ? rango[0] * 60 : 0, cierra = rango ? rango[1] * 60 : 24 * 60
  if (evento) {
    const inicio = enChile(evento.fecha).min
    const desde = Math.max(inicio - 120, abre), hasta = Math.min(inicio + 90, cierra - 1, 24 * 60 - 1)
    return desde <= hasta ? { desde, hasta } : { desde: Math.max(inicio - 120, 0), hasta: Math.min(inicio + 90, 24 * 60 - 1) }
  }
  if (!rango) return null
  return { desde: abre, hasta: cierra - 60 }
}

function estadoLocal() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Santiago", weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]))
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday)
  const h = Number(p.hour), rango = local.horasPorDia[dia]
  return !!rango && h >= rango[0] && h < rango[1]
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f) }, [])
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", solid || open ? "border-b border-border bg-noche-950/90 backdrop-blur-md" : "bg-transparent")}
      style={{ paddingTop: "env(safe-area-inset-top,0px)" }}>
      <nav className="gutter mx-auto flex h-[72px] max-w-[1240px] items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <img src={logo} alt="" className="h-12 w-12 rounded-full" />
          <span className="oro-text font-display text-xl uppercase">La Tribuna</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([h, t]) => <a key={h} href={h} className="text-sm font-medium text-crema/80 transition hover:text-oro">{t}</a>)}
          <Button asChild size="sm" className="oro-bg"><a href="#reservas">Reservar</a></Button>
        </div>
        <button className="grid h-11 w-11 place-items-center text-oro md:hidden" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden md:hidden">
            <div className="gutter flex flex-col gap-1 pb-6">
              {links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)} className="oro-text py-2 font-display text-2xl uppercase">{t}</a>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function SectionTitle({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div>
        <p className="mb-3 font-semibold text-oro">{kicker}</p>
        <h2 className="oro-text font-display text-[clamp(2.1rem,5vw,3.6rem)] uppercase leading-[1.2]">{title}</h2>
      </div>
      {children}
    </div>
  )
}

function Partidos({ lista, onPick }: { lista: Evento[] | null; onPick: (e: Evento) => void }) {
  return (
    <section id="partidos" className="gutter bg-noche-950 py-20">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle kicker="Transmisiones en vivo" title="Próximos partidos">
          <p className="max-w-sm text-muted-foreground">Los partidos más importantes de la semana, en pantalla y con buena comida. En los clásicos el local se llena: reserva antes del pitazo.</p>
        </SectionTitle>
        {lista && lista.length === 0 && (
          <div className="rounded-2xl border border-oro/30 bg-noche-900 p-8 text-lg">
            <p className="font-display text-2xl uppercase text-crema">Pronto, la cartelera de la semana</p>
            <p className="mt-2 text-muted-foreground">Estamos armando los próximos partidos. Pregúntanos por WhatsApp al {local.whatsapp} o síguenos en <a className="text-oro hover:underline" href={local.instagramUrl} target="_blank" rel="noreferrer">{local.instagram}</a>.</p>
          </div>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {!lista && [0, 1, 2].map(i => <div key={i} className="h-[430px] animate-pulse rounded-2xl border border-border bg-noche-900" />)}
          {lista?.map(e => (
            <EventCountdownCard key={e.titulo + +e.fecha} title={e.titulo} competition={e.competencia} date={e.fecha} screen={e.pantalla} seats={e.cupos} onJoin={() => onPick(e)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Destacados() {
  const [big, ...rest] = destacados
  const Tile = ({ d, className, i }: { d: typeof big; className?: string; i: number }) => (
    <motion.figure initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
      className={cn("group relative overflow-hidden rounded-2xl border border-border", className)}>
      <img src={d.foto} alt={d.nombre} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-noche-950 via-noche-950/40 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h3 className={cn("font-display uppercase leading-tight text-crema", d.grande ? "text-3xl sm:text-4xl" : "text-xl")}>{d.nombre}</h3>
          <span className="oro-bg whitespace-nowrap rounded-full px-3 py-1 text-sm font-bold text-noche-950">{clp(d.precio)}</span>
        </div>
        <p className={cn("mt-2 text-crema/80", d.grande ? "max-w-md" : "text-sm")}>{d.desc}</p>
      </figcaption>
    </motion.figure>
  )
  return (
    <section id="destacados" className="gutter bg-noche-900 py-20">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle kicker="Lo que más se pide" title="Los titulares" />
        <div className="grid auto-rows-[280px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tile d={big} i={0} className="sm:col-span-2 sm:row-span-2" />
          <Tile d={rest[0]} i={1} className="sm:col-span-2" />
          <Tile d={rest[1]} i={2} />
          <motion.a href="#carta" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
            className="group flex flex-col justify-between rounded-2xl border border-oro/40 bg-[radial-gradient(circle_at_top_right,#2e271d,#0f0d0b_70%)] p-6 transition hover:border-oro">
            <span className="oro-text font-display text-6xl leading-none">{totalPlatos}</span>
            <div>
              <p className="text-lg font-semibold">opciones en la carta</p>
              <p className="mt-1 text-sm text-muted-foreground">Cocina peruana, chilena y venezolana, cafetería y postres de la casa.</p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-oro">Ver carta <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  )
}

function Cocteleria({ verBar }: { verBar: () => void }) {
  const track = useRef<HTMLDivElement>(null)
  const move = (dir: number) => { const t = track.current; if (t) t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: "smooth" }) }
  return (
    <section className="gutter overflow-hidden bg-noche-950 py-20">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <SectionTitle kicker="De nuestra barra" title="Coctelería" />
          <p className="max-w-md text-lg text-crema/80">Sabores que cuentan historias, cócteles que despiertan emociones. Cócteles de autor, tiki y clásicos preparados al momento.</p>
          <ul className="mt-6 max-w-md space-y-2">
            {bar[0].items.slice(0, 4).map(c => (
              <li key={c.n} className="flex items-baseline gap-3"><span className="font-semibold">{c.n}</span><span className="leader" /><span className="font-bold text-oro">{clp(c.p!)}</span></li>
            ))}
          </ul>
          <button onClick={verBar} className="mt-5 inline-flex items-center gap-2 font-semibold text-oro hover:underline">Ver carta de bar completa <ArrowRight className="h-4 w-4" /></button>
          <div className="mt-6 flex gap-2">
            <Button variant="outline" size="sm" aria-label="Anterior" onClick={() => move(-1)} className="h-11 w-11 rounded-full p-0"><ChevronLeft /></Button>
            <Button variant="outline" size="sm" aria-label="Siguiente" onClick={() => move(1)} className="h-11 w-11 rounded-full p-0"><ChevronRight /></Button>
          </div>
        </div>
        <div ref={track} tabIndex={0} aria-label="Fotos de cócteles" onKeyDown={e => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1) }}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto outline-none">
          {cocteles.map((c, i) => (
            <motion.figure key={c.alt} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className="relative aspect-[3/4] w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl border border-border sm:w-[calc((100%-2rem)/3)]">
              <img src={c.foto} alt={c.alt} loading="lazy" className="h-full w-full object-cover" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

type Modo = "cocina" | "bar"
const cartas: Record<Modo, Categoria[]> = { cocina: carta, bar }
function Carta({ modo, setModo }: { modo: Modo; setModo: (m: Modo) => void }) {
  const [catPor, setCatPor] = useState<Record<Modo, string>>({ cocina: carta[0].id, bar: bar[0].id })
  const cat = catPor[modo], setCat = (c: string) => setCatPor({ ...catPor, [modo]: c })
  const fuente = cartas[modo]
  const [q, setQ] = useState("")
  const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  const lista = useMemo(() => {
    if (!q.trim()) return fuente.filter(c => c.id === cat)
    const t = norm(q.trim())
    return [...carta, ...bar].map(c => ({ ...c, items: c.items.filter(i => norm(c.titulo + " " + i.n + " " + (i.d ?? "")).includes(t)) })).filter(c => c.items.length)
  }, [cat, q, fuente])
  return (
    <section id="carta" className="gutter bg-noche-900 py-20">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle kicker="Nuestra carta" title="Formación completa">
          <label className="relative w-full max-w-sm" htmlFor="buscar">
            <span className="sr-only">Buscar en la carta</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-oro" />
            <input id="buscar" value={q} onChange={e => setQ(e.target.value)} placeholder="Busca un plato o ingrediente"
              className="h-12 w-full rounded-full border border-input bg-noche-950 pl-12 pr-10 text-base text-crema outline-none placeholder:text-crema/40 focus:border-oro" />
            {q && <button aria-label="Borrar búsqueda" onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-crema/60"><X className="h-4 w-4" /></button>}
          </label>
        </SectionTitle>

        <div className={cn("mb-6 inline-flex rounded-full border border-oro/40 p-1", q && "pointer-events-none opacity-40")}>
          {([["cocina", "Cocina", UtensilsCrossed], ["bar", "Bar y cócteles", Martini]] as const).map(([m, t, Icon]) => (
            <button key={m} onClick={() => setModo(m)} aria-pressed={modo === m}
              className={cn("relative flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold transition", modo === m ? "text-noche-950" : "text-crema/80 hover:text-crema")}>
              {modo === m && <motion.span layoutId="modo" className="oro-bg absolute inset-0 rounded-full" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <Icon className="relative h-4 w-4" /><span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <div role="tablist" aria-label="Categorías" className={cn("no-scrollbar -mx-1 mb-8 flex gap-2 overflow-x-auto px-1 pb-2 transition-opacity", q && "pointer-events-none opacity-40")}>
          {fuente.map(c => (
            <button key={c.id} role="tab" aria-selected={c.id === cat} onClick={() => setCat(c.id)}
              className={cn("relative shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition", c.id === cat ? "border-oro text-noche-950" : "border-border text-crema/80 hover:border-oro/60")}>
              {c.id === cat && <motion.span layoutId="pill" className="oro-bg absolute inset-0 rounded-full" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{c.titulo}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={q ? "q:" + q : modo + cat} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }} className="space-y-12">
            {lista.length === 0 && <p className="text-lg text-muted-foreground">No encontramos “{q}”. Prueba con otra palabra, como “lomo”, “maracuyá” o “café”.</p>}
            {lista.map(c => (
              <div key={c.id}>
                <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-display text-2xl uppercase text-crema">{c.titulo}</h3>
                  {c.nota && <span className="text-sm italic text-oro">{c.nota}</span>}
                </div>
                <ul className="grid gap-x-14 gap-y-6 md:grid-cols-2">
                  {c.items.map(p => (
                    <li key={p.n}>
                      <div className="flex items-baseline gap-3">
                        <h4 className="text-lg font-semibold">{p.n}</h4>
                        <span className="leader" />
                        {p.p != null && <span className="whitespace-nowrap text-lg font-bold text-oro">{clp(p.p)}</span>}
                      </div>
                      {p.pd && <p className="mt-0.5 text-sm font-semibold text-oro">{p.pd}</p>}
                      {p.d && <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
        <p className="mt-12 text-sm text-crema/50">Precios en pesos chilenos (CLP), incluyen IVA. Carta sujeta a cambios sin previo aviso.</p>
      </div>
    </section>
  )
}

function Historia() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] })
  const h = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <section id="historia" className="gutter bg-noche-950 py-20">
      <div className="mx-auto grid max-w-[1240px] items-start gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border lg:sticky lg:top-28 lg:aspect-[4/4.4]">
          <img src={fotos.torre} alt="Torre de carnes a la parrilla humeante, recién servida" loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-noche-950/85 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
            <p className="text-sm uppercase tracking-[0.3em] text-oro">Copiapó · {local.desde}</p>
            <img src={logo} alt="" className="h-20 w-20 rounded-full" />
          </div>
        </div>
        <div>
          <SectionTitle kicker="By Ají Rocoto" title="Nuestra historia" />
          <div className="space-y-5 text-lg leading-relaxed text-crema/85">
            {historia.parrafos.map((p, i) => <p key={i} className={i === 0 ? "text-xl text-crema" : ""}>{p}</p>)}
          </div>
          <div ref={ref} className="relative mt-12 pl-10">
            <div className="absolute bottom-0 left-[11px] top-0 w-px bg-border" />
            <motion.div style={{ scaleY: h }} className="oro-bg absolute bottom-0 left-[10px] top-0 w-[3px] origin-top" />
            <ol className="space-y-9">
              {historia.pilares.map(e => (
                <motion.li key={e.titulo} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} className="relative">
                  <span className="absolute -left-10 top-1 grid h-6 w-6 place-items-center rounded-full border border-oro bg-noche-950"><span className="oro-bg h-2.5 w-2.5 rounded-full" /></span>
                  <h3 className="font-display text-2xl uppercase text-crema">{e.titulo}</h3>
                  <p className="mt-1 text-muted-foreground">{e.texto}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function Comunidad() {
  const cards = [
    { icon: Star, t: "El tercer tiempo lo cuentas tú", d: "La comida, la atención, el ambiente o lo que podemos mejorar. Tu reseña ayuda a la próxima mesa a elegir.", cta: "Opinar en Google", href: local.resenas },
    { icon: Gift, t: "Tarjeta de fidelización", d: "Suma sellos con cada visita y canjea premios de la casa. Gratis, sin apps, directo en tu navegador.", cta: "Activar mi tarjeta", href: local.fidelizacion },
  ]
  return (
    <section className="gutter bg-noche-900 py-20">
      <div className="mx-auto grid max-w-[1240px] gap-5 md:grid-cols-2">
        {cards.map(({ icon: Icon, t, d, cta, href }) => (
          <a key={t} href={href} target="_blank" rel="noreferrer"
            className="group relative overflow-hidden rounded-2xl border border-border bg-noche-950 p-8 transition hover:border-oro/70">
            <Icon className="absolute -right-6 -top-6 h-40 w-40 text-oro/10 transition-transform duration-500 group-hover:rotate-12" strokeWidth={1} />
            <Icon className="h-8 w-8 text-oro" />
            <h3 className="mt-5 font-display text-2xl uppercase">{t}</h3>
            <p className="mt-3 max-w-md text-muted-foreground">{d}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-oro">{cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Reservas({ lista, partido, setPartido }: { lista: Evento[] | null; partido: string; setPartido: (s: string) => void }) {
  const abierto = estadoLocal()
  const hoy = enChile(new Date())
  const evento = lista?.find(e => idEvento(e) === partido)
  const [fecha, setFecha] = useState(hoy.fecha)
  const [hora, setHora] = useState("20:00")
  const [error, setError] = useState("")
  const [sent, setSent] = useState<null | { nombre: string; personas: string }>(null)
  const [datos, setDatos] = useState({ nombre: "", personas: "4" }) // se conservan al presionar "Editar"

  // Al elegir un partido: la fecha queda fija en la del partido y la hora se propone 30 min antes del inicio
  useEffect(() => {
    if (!evento) return
    const e = enChile(evento.fecha)
    const v = ventanaReserva(e.fecha, evento)!
    setFecha(e.fecha)
    setHora(hhmm(Math.min(Math.max(e.min - 30, v.desde), v.hasta)))
    setError("")
  }, [partido]) // eslint-disable-line react-hooks/exhaustive-deps

  const ventana = fecha ? ventanaReserva(fecha, evento) : null
  const inicioPartido = evento ? hhmm(enChile(evento.fecha).min) : ""

  const validar = (f: FormData): string => {
    if (!String(f.get("nombre") ?? "").trim()) return "Escribe tu nombre."
    const n = Number(f.get("personas"))
    if (!Number.isInteger(n) || n < 1 || n > 40) return "Indica cuántas personas vienen (entre 1 y 40)."
    if (!fecha || !hora) return "Elige fecha y hora."
    if (!evento && fecha < hoy.fecha) return "Esa fecha ya pasó."
    if (!ventana) return "Los domingos estamos cerrados. Elige otro día."
    const m = aMin(hora)
    if (fecha === hoy.fecha && m < hoy.min) return "Esa hora ya pasó. Elige una hora más tarde."
    if (m < ventana.desde || m > ventana.hasta) {
      return evento
        ? `A las ${hora} no se puede reservar para este partido. Elige una hora entre las ${hhmm(ventana.desde)} y las ${hhmm(ventana.hasta)}.`
        : `A las ${hora} no tomamos reservas ese día. Elige una hora entre las ${hhmm(ventana.desde)} y las ${hhmm(ventana.hasta)}.`
    }
    return ""
  }

  const field = "mt-1.5 h-12 w-full rounded-lg border border-input bg-noche-950 px-3 text-base text-crema outline-none focus:border-oro [color-scheme:dark] read-only:opacity-70"
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const msg = validar(f)
    setError(msg)
    if (msg) return
    const d = { nombre: String(f.get("nombre")).trim(), personas: String(f.get("personas")) }
    setDatos(d); setSent(d)
  }
  const fechaTxt = fechaLarga(fecha)
  const detallePartido = evento ? ` para ver ${evento.titulo} (empieza a las ${inicioPartido})` : ""
  const wa = sent && `${local.whatsappUrl}?text=${encodeURIComponent(`Hola La Tribuna, quiero reservar una mesa para ${sent.personas} personas el ${fechaTxt} a las ${hora}${detallePartido}. A nombre de ${sent.nombre}.`)}`
  return (
    <section id="reservas" className="gutter bg-noche-950 py-20">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle kicker="Reservas" title="Asegura tu lugar en la tribuna" />
          <ul className="space-y-6 text-lg">
            <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-oro" /><span>{local.direccion}<br /><a href={local.mapa} target="_blank" rel="noreferrer" className="text-base text-oro underline-offset-4 hover:underline">Cómo llegar</a></span></li>
            <li className="flex gap-4"><MessageCircle className="mt-1 shrink-0 text-oro" /><span>WhatsApp {local.whatsapp}<br /><span className="text-base text-muted-foreground">Pedidos y reservas</span></span></li>
            <li className="flex gap-4"><AtSign className="mt-1 shrink-0 text-oro" /><a href={local.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-oro">{local.instagram}</a></li>
            <li className="flex gap-4"><Clock className="mt-1 shrink-0 text-oro" />
              <div>
              <span className={cn("mb-2 inline-flex items-center gap-2 rounded-full border px-3 py-0.5 text-sm font-semibold", abierto ? "border-emerald-500/50 text-emerald-400" : "border-red-500/50 text-red-400")}>
                <span className={cn("h-2 w-2 rounded-full", abierto ? "bg-emerald-400" : "bg-red-400")} />{abierto ? "Abierto ahora" : "Cerrado ahora"}
              </span>
              <table className="text-left"><tbody>{local.horario.map(h => <tr key={h.dias}><td className="pr-6">{h.dias}</td><td className="whitespace-nowrap text-muted-foreground">{h.horas}</td></tr>)}</tbody></table>
              </div>
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-oro/30 bg-noche-900 p-6 sm:p-8">
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center gap-4">
              <CheckCircle2 className="h-12 w-12 text-oro" />
              <h3 className="font-display text-3xl uppercase">Casi listo, {sent.nombre}</h3>
              <p className="text-muted-foreground"><span className="first-letter:uppercase inline-block">{fechaTxt}</span>, {hora} h · {sent.personas} personas{evento && ` · ${evento.titulo}`}. Envíanos el mensaje por WhatsApp y te confirmamos la mesa.</p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="oro-bg"><a href={wa!} target="_blank" rel="noreferrer"><MessageCircle className="mr-2 h-5 w-5" />Enviar por WhatsApp</a></Button>
                <Button variant="outline" size="lg" onClick={() => setSent(null)}>Editar</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
              <h3 className="font-display text-2xl uppercase sm:col-span-2">Reserva tu mesa</h3>
              <label className="sm:col-span-2" htmlFor="nombre">Nombre<input id="nombre" name="nombre" required className={field} autoComplete="name" defaultValue={datos.nombre} /></label>
              <label htmlFor="personas">Personas<input id="personas" name="personas" type="number" min={1} max={40} defaultValue={datos.personas} required className={field} /></label>
              <label htmlFor="partido">Partido (opcional)
                <select id="partido" value={evento ? partido : ""} onChange={e => setPartido(e.target.value)} className={field}>
                  <option value="">Ninguno</option>
                  {lista?.map(e => <option key={idEvento(e)} value={idEvento(e)}>{e.titulo} · {fechaLarga(enChile(e.fecha).fecha).replace(/^\w/, c => c.toUpperCase())} {hhmm(enChile(e.fecha).min)}</option>)}
                </select>
              </label>
              <label htmlFor="fecha">Fecha
                <input id="fecha" name="fecha" type="date" required className={field} value={fecha} min={hoy.fecha} readOnly={!!evento}
                  onChange={e => { setFecha(e.target.value); setError("") }} />
              </label>
              <label htmlFor="hora">Hora
                <input id="hora" name="hora" type="time" required step={900} className={field} value={hora}
                  min={ventana ? hhmm(ventana.desde) : undefined} max={ventana ? hhmm(ventana.hasta) : undefined}
                  onChange={e => { setHora(e.target.value); setError("") }} />
              </label>
              <p className="text-sm text-muted-foreground sm:col-span-2">
                {evento
                  ? <>El partido empieza a las <b className="text-oro">{inicioPartido}</b>. Te sugerimos llegar 30 minutos antes. Para este partido puedes reservar entre las {hhmm(ventana!.desde)} y las {hhmm(ventana!.hasta)}.</>
                  : ventana ? <>Ese día atendemos reservas entre las {hhmm(ventana.desde)} y las {hhmm(ventana.hasta)}.</> : <>Los domingos estamos cerrados.</>}
              </p>
              {error && <p role="alert" className="rounded-lg border border-red-500/50 bg-red-500/10 px-3 py-2 text-sm text-red-300 sm:col-span-2">{error}</p>}
              <Button type="submit" size="lg" className="oro-bg mt-2 sm:col-span-2">Continuar</Button>
              <p className="text-sm text-muted-foreground sm:col-span-2">La reserva se confirma por WhatsApp.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="gutter border-t border-border bg-noche-950 pb-10 pt-14">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-8">
        <div className="flex items-center gap-5">
          <img src={logo} alt="Logo La Tribuna by Ají Rocoto" className="h-28 w-28 rounded-full" />
          <div>
            <div className="oro-text font-display text-3xl uppercase">La Tribuna</div>
            <p className="text-muted-foreground">{local.tipo} · {local.direccion}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-crema/80">
          <a className="hover:text-oro" href={local.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp {local.whatsapp}</a>
          <a className="hover:text-oro" href={local.instagramUrl} target="_blank" rel="noreferrer">Instagram {local.instagram}</a>
          <a className="hover:text-oro" href={local.cartaDigital} target="_blank" rel="noreferrer">Carta digital</a>
        </div>
      </div>
      <div className="oro-line mx-auto mt-10 max-w-[1240px]" />
      <p className="mx-auto mt-6 max-w-[1240px] text-sm text-crema/50">© {new Date().getFullYear()} La Tribuna by Ají Rocoto · Copiapó, Chile</p>
    </footer>
  )
}

export default function App() {
  const [partido, setPartido] = useState("")
  const [modo, setModo] = useState<Modo>("cocina")
  const lista = usePartidos()
  const next = lista?.[0]
  const verBar = () => { setModo("bar"); document.getElementById("carta")?.scrollIntoView({ behavior: "smooth" }) }
  const pick = (e: Evento) => { setPartido(idEvento(e)); document.getElementById("reservas")?.scrollIntoView({ behavior: "smooth" }) }
  return (
    <>
      <Nav />
      <main>
        <ShaderHero title={local.nombre} firma={local.firma} tipo={local.tipo} lema={local.lema} foto={fotos.lomo}
          next={next && { titulo: next.titulo, cuando: cuando(next.fecha) }} />
        <Partidos lista={lista} onPick={pick} />
        <Destacados />
        <Cocteleria verBar={verBar} />
        <Carta modo={modo} setModo={setModo} />
        <Historia />
        <Comunidad />
        <Reservas lista={lista} partido={partido} setPartido={setPartido} />
      </main>
      <Footer />
    </>
  )
}
