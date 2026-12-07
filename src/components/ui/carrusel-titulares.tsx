import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion"
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import { clp, local, type Titular } from "@/data"
import { cn } from "@/lib/utils"
import { FotoTitular } from "@/components/ui/efectos-titular"

/**
 * Carrusel 3D "Los titulares".
 * Al cambiar de plato, un botín entra en escena y patea el plato del centro fuera de la cancha;
 * el siguiente llega como un pase, girando, y rebota al quedar en el centro.
 * Con "reducir movimiento" activado no hay patada: los platos solo cambian de lugar.
 */

type Kick = { id: number; dir: 1 | -1; out: number; inn: number }
const BLOQUEO_MS = 650

/** Distancia circular más corta entre dos posiciones (para un carrusel infinito). */
const wrap = (d: number, n: number) => {
  let r = ((d % n) + n) % n
  if (r > n / 2) r -= n
  return r
}

function useAncho() {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const medir = () => setW(el.clientWidth)
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    medir()
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

function lugar(d: number, size: number, compacto: boolean) {
  const a = Math.abs(d), s = Math.sign(d)
  const paso = size * (compacto ? 0.66 : 0.74)
  const visible = a <= (compacto ? 1 : 2)
  return {
    x: a === 0 ? 0 : s * (paso + (a - 1) * paso * 0.6),
    y: -a * size * 0.04,
    scale: a === 0 ? 1 : a === 1 ? 0.62 : 0.44,
    rotateY: -s * Math.min(a, 2) * 16,
    opacity: visible ? (a === 0 ? 1 : a === 1 ? 0.55 : 0.25) : 0,
    filter: a === 0 ? "blur(0px) brightness(1)" : `blur(${a * 1.5}px) brightness(0.55)`,
    zIndex: 10 - a,
  }
}

function Plato({ t, d, size, ancho, compacto, pateado, llega, quieto, onClick }: {
  t: Titular; d: number; size: number; ancho: number; compacto: boolean
  pateado: Kick | null; llega: Kick | null; quieto: boolean; onClick: () => void
}) {
  const ctrl = useAnimationControls()
  const hecho = useRef(0)
  // El efecto especial parte cuando el plato ya aterrizó al centro.
  const [listo, setListo] = useState(false)
  useEffect(() => {
    if (d !== 0) { setListo(false); return }
    const id = window.setTimeout(() => setListo(true), quieto ? 0 : 1000)
    return () => clearTimeout(id)
  }, [d, quieto])
  const { x, y, scale, rotateY, opacity, filter, zIndex } = lugar(d, size, compacto)

  useEffect(() => {
    if (!size) return
    const final = { x, y, scale, rotateY, rotate: 0, opacity, filter }
    if (quieto) { ctrl.set(final); return }

    // 1) El plato pateado: aguanta hasta el golpe, se aplasta un poco, sale volando en arco
    //    girando y, ya invisible, se acomoda en su nuevo lugar.
    if (pateado && pateado.id !== hecho.current) {
      hecho.current = pateado.id
      const k = pateado.dir
      ctrl.set({ x: 0, y: 0, scale: 1, rotate: 0, rotateY: 0, opacity: 1, filter: "blur(0px) brightness(1)" })
      const times = [0, 0.22, 0.27, 0.62, 0.66, 1]
      ctrl.start({
        x: [0, 0, -k * size * 0.04, -k * ancho * 0.62, x, x],
        y: [0, 0, size * 0.03, -size * 0.95, y, y],
        rotate: [0, 0, -k * 12, -k * 620, 0, 0],
        scale: [1, 1, 0.86, 0.42, scale * 0.8, scale],
        opacity: [1, 1, 1, 0, 0, opacity],
        rotateY: [0, 0, 0, 0, rotateY, rotateY],
        filter: [final.filter, final.filter, "blur(0px) brightness(1.25)", "blur(2px) brightness(1)", filter, filter],
        transition: { duration: 1.05, times, ease: "easeOut" },
      })
      return
    }

    // 2) El plato que llega: entra como un pase rodando y da un par de botes al llegar.
    if (llega && llega.id !== hecho.current) {
      hecho.current = llega.id
      const k = llega.dir
      ctrl.start({
        x, rotateY, opacity, filter,
        y: [null, -size * 0.2, size * 0.015, -size * 0.045, y],
        scale: [null, scale * 0.92, scale * 1.06, scale * 0.98, scale],
        rotate: [0, -k * 360],
        transition: {
          delay: 0.2,
          x: { type: "spring", stiffness: 90, damping: 15, delay: 0.2 },
          y: { duration: 0.8, times: [0, 0.4, 0.68, 0.84, 1], ease: "easeOut", delay: 0.2 },
          scale: { duration: 0.8, times: [0, 0.4, 0.68, 0.84, 1], delay: 0.2 },
          rotate: { duration: 0.7, ease: [0.2, 0.7, 0.3, 1], delay: 0.2 },
          opacity: { duration: 0.3, delay: 0.2 },
        },
      }).then(() => ctrl.set({ rotate: 0 }))
      return
    }

    // 3) El resto se corre a su nuevo lugar.
    ctrl.start({ ...final, transition: { type: "spring", stiffness: 110, damping: 18, opacity: { duration: 0.35 }, filter: { duration: 0.35 } } })
  }, [x, y, scale, rotateY, opacity, filter, size, ancho, quieto, pateado?.id, llega?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.button type="button" animate={ctrl} initial={false} onClick={onClick}
      tabIndex={-1} aria-hidden="true"
      style={{ width: size, height: size, zIndex: pateado ? 20 : zIndex, left: `calc(50% - ${size / 2}px)`, top: `calc(50% - ${size / 2}px)`, pointerEvents: opacity ? "auto" : "none" }}
      className="absolute cursor-pointer outline-none">
      <FotoTitular t={t} size={size} activo={listo} quieto={quieto} />
    </motion.button>
  )
}

/** Botín estilizado (colores de La Tribuna) que barre de derecha a izquierda; se refleja para "anterior". */
function Botin({ dir, size }: { dir: 1 | -1; size: number }) {
  const w = size * 0.4, h = size * 1.2
  const pierna = (estela: number) => (
    <motion.div key={estela}
      initial={{ rotate: -60, opacity: 0 }}
      animate={{ rotate: [-60, -78, 0, 42], opacity: estela ? [0, 0.35, 0.3, 0] : [0, 1, 1, 0] }}
      transition={{ duration: 0.85, times: [0, 0.12, 0.27, 0.52], ease: "easeInOut", delay: estela * 0.035 }}
      style={{ width: w, height: h, left: size * 0.3 - w / 2, top: size * 0.4 - h, transformOrigin: "50% 0%" }}
      className="absolute [mask-image:linear-gradient(to_bottom,transparent_0%,black_42%)]">
      <svg viewBox="0 0 100 300" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`botin-oro-${estela}`} x1="0" x2="1">
            <stop offset="0" stopColor="#9e7849" /><stop offset=".5" stopColor="#f0d3a5" /><stop offset="1" stopColor="#d8ab74" />
          </linearGradient>
        </defs>
        {/* media con franjas */}
        <rect x="31" y="0" width="38" height="226" rx="6" fill="#221d16" />
        <rect x="31" y="150" width="38" height="10" fill={`url(#botin-oro-${estela})`} />
        <rect x="31" y="168" width="38" height="10" fill={`url(#botin-oro-${estela})`} />
        {/* botín */}
        <path d="M71 214 L71 266 Q71 284 54 286 L10 286 Q-2 286 0 274 Q2 262 16 258 L29 252 L29 214 Z" fill="#1d1913" stroke={`url(#botin-oro-${estela})`} strokeWidth="3" />
        <path d="M18 262 Q40 246 66 236" fill="none" stroke={`url(#botin-oro-${estela})`} strokeWidth="5" strokeLinecap="round" />
        <path d="M34 228 l14 0 M33 238 l14 0" stroke="#f3ebdf" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round" />
        {/* toperoles */}
        {[8, 24, 46, 60].map(sx => <rect key={sx} x={sx} y="285" width="7" height="9" rx="2" fill={`url(#botin-oro-${estela})`} />)}
      </svg>
    </motion.div>
  )
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-0 w-0" style={{ transform: `scaleX(${dir})` }}>
      {pierna(2)}{pierna(1)}{pierna(0)}
    </div>
  )
}

/** Destello y líneas de velocidad en el punto del golpe. */
function Impacto({ dir, size }: { dir: 1 | -1; size: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-0 w-0" style={{ transform: `translate(${dir * size * 0.1}px, ${size * 0.33}px)` }}>
      <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1, 1.6], opacity: [0, 0.95, 0] }}
        transition={{ duration: 0.45, delay: 0.24, ease: "easeOut" }}
        className="absolute -left-12 -top-12 h-24 w-24 rounded-full bg-[radial-gradient(circle,#fff7e6_0%,#f0d3a5_30%,rgba(216,171,116,0)_70%)]" />
      {Array.from({ length: 9 }, (_, i) => {
        const ang = (dir === 1 ? 215 : -35) + (i - 4) * 9
        return (
          <motion.span key={i} initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: [0, 1, 1], opacity: [0, 1, 0], x: [0, 0, Math.cos(ang * Math.PI / 180) * size * 0.18] }}
            transition={{ duration: 0.45, delay: 0.25 + (i % 3) * 0.02, ease: "easeOut" }}
            style={{ rotate: ang, width: size * (0.16 + (i % 3) * 0.05), transformOrigin: "0% 50%" }}
            className="absolute left-0 top-0 h-[3px] rounded-full bg-gradient-to-r from-oro-claro to-transparent" />
        )
      })}
    </div>
  )
}

export function CarruselTitulares({ items, totalPlatos }: { items: Titular[]; totalPlatos: number }) {
  const n = items.length
  const [activo, setActivo] = useState(0)
  const [kick, setKick] = useState<Kick | null>(null)
  const bloqueo = useRef(0)
  const contador = useRef(0)
  const reducir = useReducedMotion() ?? false
  const [ref, ancho] = useAncho()
  const compacto = ancho > 0 && ancho < 640
  const size = !ancho ? 0 : compacto ? Math.min(ancho * 0.66, 320) : Math.min(ancho * 0.44, 410)
  const t = items[activo]

  const ir = useCallback((destino: number, dir?: 1 | -1) => {
    const nuevo = ((destino % n) + n) % n
    if (nuevo === activo || Date.now() < bloqueo.current) return
    bloqueo.current = Date.now() + (reducir ? 0 : BLOQUEO_MS)
    const sentido = dir ?? (wrap(nuevo - activo, n) > 0 ? 1 : -1)
    setKick({ id: ++contador.current, dir: sentido, out: activo, inn: nuevo })
    setActivo(nuevo)
  }, [activo, n, reducir])

  const siguiente = () => ir(activo + 1, 1)
  const anterior = () => ir(activo - 1, -1)

  const wa = `${local.whatsappUrl}?text=${encodeURIComponent(`Hola La Tribuna, quiero consultar por ${t.nombre}.`)}`

  return (
    <div role="region" aria-roledescription="carrusel" aria-label="Los titulares" tabIndex={0}
      onKeyDown={e => { if (e.key === "ArrowRight") { e.preventDefault(); siguiente() } if (e.key === "ArrowLeft") { e.preventDefault(); anterior() } }}
      className="grid items-center gap-8 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-oro lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">

      {/* Cancha */}
      <motion.div ref={ref} onPanEnd={(_, i) => { if (i.offset.x < -45) siguiente(); else if (i.offset.x > 45) anterior() }}
        className="relative touch-pan-y select-none [perspective:1200px]" style={{ height: size ? size * (compacto ? 1.12 : 1.28) : 360 }}>
        <div aria-hidden className="absolute inset-x-[4%] bottom-[6%] top-[38%] rounded-[50%] border border-oro/15 bg-[radial-gradient(ellipse_at_center,rgba(216,171,116,0.16),rgba(8,7,6,0)_68%)] [transform:rotateX(62deg)]">
          <div className="absolute left-1/2 top-1/2 h-[46%] w-[26%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-oro/20" />
          <div className="absolute inset-y-0 left-1/2 border-l border-oro/15" />
        </div>
        {size > 0 && items.map((it, i) => (
          <Plato key={it.nombre} t={it} d={wrap(i - activo, n)} size={size} ancho={ancho} compacto={compacto} quieto={reducir}
            pateado={kick && !reducir && kick.out === i ? kick : null}
            llega={kick && !reducir && kick.inn === i ? kick : null}
            onClick={() => ir(i)} />
        ))}
        {kick && !reducir && size > 0 && (
          <div key={kick.id}>
            <Botin dir={kick.dir} size={size} />
            <Impacto dir={kick.dir} size={size} />
          </div>
        )}
      </motion.div>

      {/* Ficha del plato */}
      <div className="relative">
        <div className="flex items-center gap-4">
          <span className="font-display text-5xl leading-none text-oro/90" aria-hidden>{String(activo + 1).padStart(2, "0")}</span>
          <div className="h-px flex-1 bg-gradient-to-r from-oro/60 to-transparent" />
          <span className="text-sm font-semibold tracking-widest text-muted-foreground">{activo + 1} / {n}</span>
        </div>
        <p className="sr-only" aria-live="polite">Titular {activo + 1} de {n}: {t.nombre}</p>
        <div className="min-h-[220px] sm:min-h-[200px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={activo} initial={{ opacity: 0, x: reducir ? 0 : (kick?.dir ?? 1) * 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reducir ? 0 : -(kick?.dir ?? 1) * 24 }}
              transition={{ duration: 0.25 }}>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: t.tono }}>{t.categoria}</p>
              <h3 className="mt-2 font-display text-3xl uppercase leading-tight text-crema sm:text-4xl">{t.nombre}</h3>
              <p className="mt-3 max-w-md text-crema/75">{t.desc}</p>
              <p className="mt-4 text-2xl font-bold text-oro">
                {t.desde && <span className="mr-1 text-base font-semibold text-muted-foreground">desde</span>}
                {clp(t.precio)}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={wa} target="_blank" rel="noreferrer" className="oro-bg inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-noche-950 transition hover:brightness-110">
            <MessageCircle className="h-4 w-4" /> Consultar por WhatsApp
          </a>
          <a href="#carta" className="group inline-flex items-center gap-2 rounded-full border border-oro/40 px-5 py-3 font-semibold text-oro transition hover:border-oro">
            Ver las {totalPlatos} opciones <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <button type="button" aria-label="Plato anterior" onClick={anterior} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-crema transition hover:border-oro hover:text-oro"><ChevronLeft /></button>
          <div className="flex flex-1 justify-center">
            {items.map((it, i) => (
              <button key={it.nombre} type="button" onClick={() => ir(i)} aria-label={`Ver ${it.nombre}`} aria-current={i === activo}
                className="grid h-7 w-6 place-items-center sm:w-7">
                <span className={cn("block h-2 rounded-full transition-all", i === activo ? "oro-bg w-6" : "w-2 bg-crema/25 hover:bg-crema/50")} />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Plato siguiente" onClick={siguiente} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-crema transition hover:border-oro hover:text-oro"><ChevronRight /></button>
        </div>
      </div>
    </div>
  )
}
