// Adaptado de "Event Countdown Card" (21st.dev/@isaiahbjork/components/event-countdown-card)
// Cambios: textos en español, identidad negro/dorado, marcador tipo estadio, cupos disponibles y estado "EN VIVO".
import { useEffect, useState } from "react"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { Calendar, Clock, MonitorPlay, Users } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Props {
  title: string; competition: string; date: Date; screen: string; seats?: number
  onJoin?: () => void; className?: string
}

export function EventCountdownCard({ title, competition, date, screen, seats, onJoin, className }: Props) {
  const calc = () => Math.max(0, Math.floor((+date - Date.now()) / 1000))
  const [left, setLeft] = useState(calc)
  const reduce = useReducedMotion()
  useEffect(() => { const t = setInterval(() => setLeft(calc()), 1000); return () => clearInterval(t) }, [date]) // eslint-disable-line

  const units = [
    { v: Math.floor(left / 86400), l: "Días" }, { v: Math.floor((left % 86400) / 3600), l: "Horas" },
    { v: Math.floor((left % 3600) / 60), l: "Min" }, { v: left % 60, l: "Seg" },
  ]
  const [home, away] = title.split(/\s+vs\.?\s+/i)
  const card: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { type: "spring", stiffness: 300, damping: 30 } },
    hover: reduce ? {} : { scale: 1.03, y: -6, transition: { type: "spring", stiffness: 300, damping: 30 } },
  }
  const fecha = date.toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" })
  const hora = date.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit", hour12: false })

  return (
    <motion.article variants={card} initial="hidden" whileInView="visible" whileHover="hover" viewport={{ once: true }}
      className={cn("group relative overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-oro/60 text-card-foreground", className)}>
      <div className={"relative flex h-44 items-center justify-center gap-4 overflow-hidden bg-[radial-gradient(ellipse_at_center,#2e271d_0%,#080706_75%)] px-4"}>
        <svg aria-hidden className="absolute inset-0 h-full w-full text-oro/20" viewBox="0 0 300 160" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="150" y1="0" x2="150" y2="160" /><circle cx="150" cy="80" r="34" />
        </svg>
        <span className={cn("oro-text relative font-display text-xl uppercase leading-tight sm:text-2xl", away ? "max-w-[42%] break-words text-right" : "max-w-full text-center")}>{home}</span>
        {away && <><span className="relative rounded-md border border-oro/40 bg-noche-950/70 px-2 py-1 text-sm font-bold text-oro">VS</span>
        <span className="oro-text relative max-w-[42%] break-words font-display text-xl uppercase leading-tight sm:text-2xl">{away}</span></>}
        {left > 0 && left < 86400 && (
          <motion.span animate={reduce ? {} : { scale: [1, 1.06, 1] }} transition={{ duration: 1, repeat: Infinity }}
            className="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">¡Hoy!</motion.span>
        )}
        <span className="absolute left-3 top-3 rounded-full border border-oro/30 bg-noche-950/70 px-3 py-1 text-xs font-semibold text-oro">{competition}</span>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2"><Calendar className="h-4 w-4" /><span className="inline-block first-letter:uppercase">{fecha}</span> · <span className="whitespace-nowrap">{hora} h</span></div>
          <div className="flex items-center gap-2"><MonitorPlay className="h-4 w-4" />{screen}</div>
          {seats != null && <div className="flex items-center gap-2"><Users className="h-4 w-4" />{seats} mesas disponibles</div>}
        </div>

        {left > 0 ? (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground"><Clock className="h-4 w-4" />Comienza en</div>
            <div className="grid grid-cols-4 gap-2">
              {units.map((u, i) => (
                <motion.div key={u.l} animate={i === 3 && !reduce ? { scale: [1, 1.1, 1], opacity: [1, 0.75, 1] } : {}} transition={{ duration: 1, repeat: Infinity }}
                  className="rounded-xl border border-border bg-noche-800 p-2 text-center">
                  <div className="text-2xl font-bold tabular-nums text-crema">{String(u.v).padStart(2, "0")}</div>
                  <div className="text-xs text-muted-foreground">{u.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-3 text-center"><div className="font-display text-2xl text-red-500">EN VIVO</div><div className="text-sm text-muted-foreground">Ven ahora, aún quedan mesas</div></div>
        )}

        <motion.button onClick={onJoin} whileHover={reduce ? {} : { scale: 1.03, y: -2 }} whileTap={reduce ? {} : { scale: 0.96 }}
          className={cn(buttonVariants(), "oro-bg h-11 w-full text-base shadow-lg shadow-oro/20")}>
          {left > 0 ? "Reservar para este partido" : "Reservar ahora"}
        </motion.button>
      </div>
    </motion.article>
  )
}
