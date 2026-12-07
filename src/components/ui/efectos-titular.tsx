import { useEffect, useState, type CSSProperties } from "react"
import { motion } from "framer-motion"
import type { Capa, Efecto, Titular } from "@/data"

/**
 * Foto del plato con su efecto especial, que solo corre cuando el plato está al centro (`activo`):
 * sándwiches y hamburguesas se desarman por ingrediente, el pollo gira, la canela del cóctel
 * se enciende y humea, y la parrilla echa humo sobre sus brasas.
 * Todo es decorativo (aria-hidden) y no se muestra con "reducir movimiento".
 */
export function FotoTitular({ t, size, activo, quieto }: { t: Titular; size: number; activo: boolean; quieto: boolean }) {
  const e = t.efecto
  const on = activo && !quieto && !!e
  const img = "pointer-events-none h-full w-full select-none object-contain"
  const sombra = "drop-shadow-[0_28px_26px_rgba(0,0,0,0.65)]"

  if (e?.tipo === "capas") return <Capas t={t} e={e} size={size} on={on} />

  return (
    <div className="relative h-full w-full">
      {on && e?.tipo === "brasas" && <Brasas e={e} size={size} />}
      <div className="h-full w-full" style={on && e?.tipo === "gira" ? { animation: "tit-gira 14s linear infinite" } : undefined}>
        <img src={t.foto} alt="" draggable={false} className={`${img} ${sombra}`} />
      </div>
      {on && e?.tipo === "brasas" && <>
        {/* reflejo de las brasas en la base del plato */}
        <span aria-hidden className="pointer-events-none absolute rounded-[50%] mix-blend-screen"
          style={{ left: "18%", width: "64%", top: "72%", height: "16%", background: "radial-gradient(ellipse at 50% 100%, rgba(255,120,40,.45), rgba(255,80,20,0) 70%)", animation: "tit-titila 1.7s ease-in-out infinite" }} />
        <Humo x={e.humo} y={26} size={size} n={12} alto={0.62} />
      </>}
      {on && e?.tipo === "fuego" && <Fuego x={e.x} y={e.y} size={size} />}
    </div>
  )
}

/* ---------- Sándwich / hamburguesa desarmado ---------- */

function Capas({ t, e, size, on }: { t: Titular; e: Extract<Efecto, { tipo: "capas" }>; size: number; on: boolean }) {
  const abierto = useCiclo(on)
  const [l, r] = e.x
  const arriba = e.capas[0].desde
  const n = e.capas.length
  const gap = size * 0.06
  const w = r - l, h = e.base - arriba
  // La foto de base lleva un "hueco" donde van las capas, para que no se vean duplicadas.
  const mascara: CSSProperties = {
    WebkitMaskImage: "linear-gradient(#000,#000), linear-gradient(#000,#000)",
    maskImage: "linear-gradient(#000,#000), linear-gradient(#000,#000)",
    WebkitMaskSize: `100% 100%, ${w}% ${h}%`, maskSize: `100% 100%, ${w}% ${h}%`,
    WebkitMaskPosition: `0 0, ${(l / (100 - w)) * 100}% ${(arriba / (100 - h)) * 100}%`,
    maskPosition: `0 0, ${(l / (100 - w)) * 100}% ${(arriba / (100 - h)) * 100}%`,
    WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
    WebkitMaskComposite: "xor", maskComposite: "exclude",
  }
  const sube = (i: number) => (abierto ? -(n - i) * gap : 0)
  const resorte = (i: number) => ({ type: "spring" as const, stiffness: 140, damping: 17, delay: abierto ? i * 0.07 : (n - i) * 0.05 })

  return (
    <motion.div className="relative h-full w-full"
      animate={{ y: abierto ? n * gap * 0.42 : 0, scale: abierto ? 0.9 : 1 }} transition={{ type: "spring", stiffness: 110, damping: 18 }}>
      <motion.img src={t.foto} alt="" draggable={false} style={mascara} animate={{ opacity: abierto ? 0.35 : 1 }} transition={{ duration: 0.5 }}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_28px_26px_rgba(0,0,0,0.65)]" />
      {e.capas.map((c, i) => (
        <motion.div key={c.desde} animate={{ y: sube(i) }} transition={resorte(i)} className="pointer-events-none absolute inset-0 drop-shadow-[0_8px_8px_rgba(0,0,0,0.45)]">
          <img src={t.foto} alt="" draggable={false} style={{ clipPath: `inset(${c.desde}% ${100 - r}% ${100 - c.hasta}% ${l}%)` }}
            className="h-full w-full select-none object-contain" />
        </motion.div>
      ))}
      {e.capas.map((c, i) => <Etiqueta key={c.desde} c={c} x={r} y={sube(i)} visible={abierto} i={i} />)}
    </motion.div>
  )
}

function Etiqueta({ c, x, y, visible, i }: { c: Capa; x: number; y: number; visible: boolean; i: number }) {
  return (
    <motion.span aria-hidden initial={false}
      animate={{ y, opacity: visible ? 1 : 0, x: visible ? 0 : -8 }}
      transition={{ type: "spring", stiffness: 140, damping: 18, delay: visible ? 0.25 + i * 0.07 : 0 }}
      style={{ left: `${x + 1}%`, top: `${(c.desde + c.hasta) / 2}%` }}
      className="pointer-events-none absolute flex -translate-y-1/2 items-center gap-1.5">
      <span className="h-px w-3 shrink-0 bg-oro sm:w-5" />
      <span className="whitespace-nowrap rounded-full border border-oro/40 bg-noche-950/85 px-2 py-0.5 text-[10px] font-semibold leading-tight text-crema shadow-lg sm:text-xs">{c.nombre}</span>
    </motion.span>
  )
}

/** Se arma y desarma en bucle mientras el plato esté al centro. */
function useCiclo(on: boolean) {
  const [abierto, setAbierto] = useState(false)
  useEffect(() => {
    if (!on) { setAbierto(false); return }
    let vivo = true
    const timers: number[] = []
    const ciclo = (espera: number) => {
      timers.push(window.setTimeout(() => {
        if (!vivo) return
        setAbierto(true)
        timers.push(window.setTimeout(() => { if (vivo) { setAbierto(false); ciclo(2600) } }, 3800))
      }, espera))
    }
    ciclo(350)
    return () => { vivo = false; timers.forEach(clearTimeout) }
  }, [on])
  return abierto
}

/* ---------- Humo, fuego y brasas ---------- */

/** Volutas de humo que suben desde una franja horizontal (x en %, y en %). */
function Humo({ x, y, size, n, alto, color = "235,230,225", opacidad = 0.5, ancho = 0.2 }: {
  x: [number, number]; y: number; size: number; n: number; alto: number; color?: string; opacidad?: number; ancho?: number
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: n }, (_, i) => {
        const f = (i * 0.618) % 1
        const d = size * ancho * (0.8 + ((i * 37) % 5) / 10)
        return (
          <span key={i} className="absolute rounded-full"
            style={{
              left: `${x[0] + (x[1] - x[0]) * f}%`, top: `${y}%`, width: d, height: d, marginTop: -d / 2,
              background: `radial-gradient(circle, rgba(${color},${opacidad}) 0%, rgba(${color},0) 68%)`,
              filter: `blur(${Math.round(size * 0.012)}px)`,
              animation: `tit-humo ${3.4 + (i % 4) * 0.55}s ease-out ${-(i * 0.47)}s infinite`,
              ["--dy" as string]: `${-size * alto}px`,
              ["--dx" as string]: `${(i % 2 ? 1 : -1) * size * (0.04 + (i % 3) * 0.03)}px`,
              ["--o" as string]: opacidad,
            }} />
        )
      })}
    </div>
  )
}

function Chispas({ x, y, size, n, color = "#ffb347", alto = 0.22, spread = 6 }: { x: number; y: number; size: number; n: number; color?: string; alto?: number; spread?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: n }, (_, i) => {
        const s = Math.max(2, size * 0.008)
        return (
          <span key={i} className="absolute rounded-full"
            style={{
              left: `${x + (((i * 0.618) % 1) - 0.5) * spread}%`, top: `${y}%`, width: s, height: s, background: color, boxShadow: `0 0 ${s * 3}px ${color}`,
              animation: `tit-chispa ${1.1 + (i % 3) * 0.35}s ease-out ${-(i * 0.37)}s infinite`,
              ["--dy" as string]: `${-size * alto * (0.6 + (i % 4) * 0.15)}px`,
              ["--dx" as string]: `${(i % 2 ? 1 : -1) * size * 0.03 * (1 + (i % 3))}px`,
            }} />
        )
      })}
    </div>
  )
}

/** Llama en la punta de la canela + humo y chispas. */
function Fuego({ x, y, size }: { x: number; y: number; size: number }) {
  const capa = (alto: number, ancho: number, fondo: string, dur: number, blur: number) => (
    <span className="absolute bottom-0 left-0 mix-blend-screen"
      style={{
        width: size * ancho, height: size * alto, background: fondo, filter: `blur(${blur}px)`,
        borderRadius: "50% 50% 45% 45% / 65% 65% 35% 35%", transformOrigin: "50% 100%",
        animation: `tit-llama ${dur}s ease-in-out infinite`,
      }} />
  )
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Humo x={[x - 3, x + 3]} y={y - 12} size={size} n={7} alto={0.5} color="225,220,215" opacidad={0.45} ancho={0.12} />
      <span className="absolute rounded-full"
        style={{ left: `${x}%`, top: `${y}%`, width: size * 0.3, height: size * 0.3, transform: "translate(-50%,-55%)", background: "radial-gradient(circle, rgba(255,150,50,.45), rgba(255,90,20,0) 65%)", animation: "tit-titila 1.1s ease-in-out infinite" }} />
      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, delay: 0.25, ease: "backOut" }}
        className="absolute h-0 w-0" style={{ left: `${x}%`, top: `${y + 1.5}%`, transformOrigin: "50% 100%" }}>
        {capa(0.17, 0.075, "radial-gradient(ellipse at 50% 80%, rgba(255,110,20,.95), rgba(230,40,0,.55) 55%, rgba(200,30,0,0) 75%)", 0.55, 2)}
        {capa(0.12, 0.052, "radial-gradient(ellipse at 50% 85%, rgba(255,210,90,1), rgba(255,140,30,.8) 55%, rgba(255,100,20,0) 80%)", 0.42, 1)}
        {capa(0.065, 0.028, "radial-gradient(ellipse at 50% 85%, #fffbe8, rgba(255,230,150,.9) 50%, rgba(255,200,100,0) 85%)", 0.33, 0.5)}
      </motion.div>
      <Chispas x={x} y={y - 4} size={size} n={5} alto={0.2} spread={4} />
    </div>
  )
}

/** Brasas encendidas en el hueco del brasero (se dibujan detrás de la foto) + chispas. */
function Brasas({ e, size }: { e: Extract<Efecto, { tipo: "brasas" }>; size: number }) {
  const [x0, x1] = e.x, [y0, y1] = e.y
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <span className="absolute rounded-[50%]"
        style={{ left: `${x0 - 6}%`, width: `${x1 - x0 + 12}%`, top: `${y0 - 4}%`, height: `${y1 - y0 + 10}%`, background: "radial-gradient(ellipse at 50% 70%, rgba(255,120,30,.85), rgba(200,40,0,.45) 45%, rgba(120,20,0,0) 72%)", filter: `blur(${size * 0.02}px)`, animation: "tit-titila 1.6s ease-in-out infinite" }} />
      {Array.from({ length: 16 }, (_, i) => {
        const f = (i * 0.618) % 1, g = (i * 0.382 + 0.2) % 1
        const d = size * (0.035 + ((i * 7) % 4) * 0.008)
        return (
          <span key={i} className="absolute rounded-[40%]"
            style={{
              left: `${x0 + (x1 - x0) * f}%`, top: `${y0 + 4 + (y1 - y0 - 6) * g}%`, width: d, height: d * 0.7, transform: "translate(-50%,-50%)",
              background: "radial-gradient(circle at 45% 40%, #ffd27a, #ff7a1a 35%, #b72a05 65%, #2a0d04 100%)",
              boxShadow: `0 0 ${d * 0.6}px rgba(255,110,30,.8)`,
              animation: `tit-titila ${0.9 + (i % 5) * 0.25}s ease-in-out ${-(i * 0.3)}s infinite`,
            }} />
        )
      })}
      <Chispas x={(x0 + x1) / 2} y={y0 + 6} size={size} n={7} alto={0.3} spread={x1 - x0 - 10} />
    </div>
  )
}
