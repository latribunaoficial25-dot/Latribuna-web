// Adaptado de "Shader Hero" (21st.dev/@beratberkayg/components/shader-hero)
// Cambios: identidad negro/dorado del logo, foto real de fondo, hinchada del logo, textos en español.
import { motion, useReducedMotion } from "framer-motion"
import { MeshGradient } from "@paper-design/shaders-react"
import { ArrowRight, Tv } from "lucide-react"
import { Button } from "@/components/ui/button"
import hinchada from "@/assets/hinchada.webp"

const letter = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.4 } } }

type Props = { title: string; firma: string; tipo: string; lema: string; foto: string; next?: { titulo: string; cuando: string } }

export function ShaderHero({ title, firma, tipo, lema, foto, next }: Props) {
  const reduce = useReducedMotion()
  return (
    <section id="inicio" className="relative min-h-[min(100svh,940px)] overflow-hidden bg-noche-950">
      <motion.img src={foto} alt="Lomo a la parrilla con arroz y papas mayo, con un partido en la pantalla del local"
        initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-gradient-to-r from-noche-950 via-noche-950/85 to-noche-950/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-noche-950 via-transparent to-noche-950/60" />
      {/* Brillo dorado animado (shader) */}
      <MeshGradient className="absolute inset-0 h-full w-full opacity-35" colors={["#000000", "#3a2a17", "#9e7849", "#000000"]}
        speed={reduce ? 0 : 0.2} distortion={0.9} swirl={0.3} />

      <div className="gutter relative z-10 mx-auto flex min-h-[min(100svh,940px)] max-w-[1240px] flex-col justify-center pb-16 pt-28">
        <div className="w-fit">
          <motion.img src={hinchada} alt="" aria-hidden initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
            className="mx-auto w-[62%]" />
          <motion.h1 variants={container} initial="hidden" animate="visible" aria-label={title}
            className="whitespace-nowrap font-display text-[clamp(3rem,11vw,8.5rem)] uppercase leading-[1.2] drop-shadow-[0_4px_30px_rgba(0,0,0,.6)]">
            {title.split("").map((c, i) => <motion.span key={i} variants={letter} className="oro-text inline-block">{c === " " ? " " : c}</motion.span>)}
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.2, duration: 0.9 }} className="oro-line mt-3" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-4 text-center text-sm uppercase tracking-[0.35em] text-oro md:text-base">{firma}</motion.p>
        </div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.8 }}
          className="mt-8 max-w-lg text-lg text-crema/85 md:text-xl"><span className="font-semibold text-crema">{tipo} en Copiapó.</span> {lema}</motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 0.8 }} className="mt-9 flex flex-wrap gap-3">
          <Button size="lg" asChild className="oro-bg"><a href="#reservas">Reservar mesa <ArrowRight className="ml-2 h-5 w-5" /></a></Button>
          <Button size="lg" variant="outline" asChild><a href="#carta">Ver la carta</a></Button>
        </motion.div>

        {next && (
          <motion.a href="#partidos" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2 }}
            className="mt-10 flex w-full max-w-md items-center gap-4 rounded-xl border border-oro/30 bg-noche-950/70 p-4 backdrop-blur-md transition hover:border-oro">
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-oro/40">
              <Tv className="h-5 w-5 text-oro" />
              <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3"><span className="absolute h-full w-full animate-ping rounded-full bg-red-500 opacity-75" /><span className="relative h-3 w-3 rounded-full bg-red-500" /></span>
            </span>
            <div><div className="text-sm text-crema/70">Próxima transmisión</div><div className="font-semibold">{next.titulo}</div><div className="text-sm text-oro">{next.cuando}</div></div>
          </motion.a>
        )}
      </div>
    </section>
  )
}
