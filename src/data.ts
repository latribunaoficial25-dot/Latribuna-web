// Datos del local. Edita aquí; la carta está en src/carta.ts.
import lomo from "@/assets/lomo.webp"
import parrilla from "@/assets/parrilla.webp"
import pollo from "@/assets/pollo.webp"
import torre from "@/assets/torre.webp"
import coctelAzul from "@/assets/coctel-azul.webp"
import coctelMaracuya from "@/assets/coctel-maracuya.webp"
import coctelTiki from "@/assets/coctel-tiki.webp"

export const local = {
  nombre: "La Tribuna",
  firma: "by Ají Rocoto",
  tipo: "Coffee & Restobar",
  desde: 2025,
  lema: "¡Disfruta y goza de sabores que despertarán tus sentidos!",
  direccion: "Rodríguez #775, Copiapó",
  mapa: "https://maps.google.com/?q=Rodriguez+775,+Copiap%C3%B3,+Chile",
  whatsapp: "+56 9 7475 2345",
  whatsappUrl: "https://wa.me/56974752345",
  instagram: "@latribuna.oficial",
  instagramUrl: "https://instagram.com/latribuna.oficial",
  cartaDigital: "https://carta-la-tribuna.netlify.app/",
  fidelizacion: "https://my.favecard.co/la-tribuna?utm_source=web&utm_medium=sitio",
  resenas: "https://www.google.com/search?q=La+Tribuna+by+Aj%C3%AD+Rocoto#lrd=0x96980500642417b3:0x19c2e18e4f01fa48,3,,,,",
  horario: [
    { dias: "Lunes a viernes", horas: "09:00 – 00:00" },
    { dias: "Sábado", horas: "10:00 – 00:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],
  // Para el aviso "Abierto ahora": [apertura, cierre] en horas, por día (0 = domingo). null = cerrado.
  horasPorDia: [null, [9, 24], [9, 24], [9, 24], [9, 24], [9, 24], [10, 24]] as ([number, number] | null)[],
}

export const fotos = { lomo, parrilla, pollo, torre, coctelAzul, coctelMaracuya, coctelTiki }

// PARTIDOS DE EJEMPLO: solo para la vista previa y el desarrollo local. En el sitio publicado
// los partidos salen de la planilla de Google (ver README).
// Las fechas son relativas a hoy para que la cuenta regresiva funcione.
// Para fechas fijas usa: new Date("2026-12-06T17:30:00")
const enDias = (dias: number, h: number, m = 0) => {
  const d = new Date(); d.setDate(d.getDate() + dias); d.setHours(h, m, 0, 0); return d
}
export type Evento = { titulo: string; competencia: string; fecha: Date; pantalla: string; cupos?: number }
// Eventos que agregas a mano y siempre se muestran (ej.: UFC, boxeo, Fórmula 1, noches temáticas).
// Ejemplo: { titulo: "Final del Mundial de Clubes", competencia: "FIFA", fecha: new Date("2026-12-20T15:00:00"), pantalla: "Todo el local" }
export const eventosManuales: Evento[] = []

export const eventos: Evento[] = [
  { titulo: "Colo-Colo vs U. de Chile", competencia: "Campeonato Nacional", fecha: enDias(0, 23, 30), pantalla: "Pantalla gigante", cupos: 12 },
  { titulo: "Deportes Copiapó vs Cobreloa", competencia: "Campeonato Nacional", fecha: enDias(1, 20, 0), pantalla: "Pantalla gigante · todo el local", cupos: 25 },
  { titulo: "Chile vs Perú", competencia: "Clasificatorias", fecha: enDias(3, 20, 0), pantalla: "Todo el local", cupos: 30 },
  { titulo: "Final Copa Libertadores", competencia: "CONMEBOL", fecha: enDias(10, 18, 0), pantalla: "Todo el local", cupos: 40 },
]

// Platos con foto (precios según la carta)
export const destacados = [
  { nombre: "Parrilla para 2 Personas", desc: "Lomo liso, costillar, ¼ pollo a la brasa, longaniza, chorizos parrilleros, ensalada, papas fritas y salsas de la casa.", precio: 38900, foto: parrilla, grande: true },
  { nombre: "Lomo Vetado 250 g", desc: "Con 2 guarniciones a elección: arroz, papas fritas, papas mayo, choclo mayo o ensalada.", precio: 23900, foto: lomo },
  { nombre: "Pollo a la Brasa", desc: "Dorado a la leña, al estilo peruano. ½ pollo con papas fritas y ensalada.", precio: 18900, foto: pollo },
]

export const cocteles = [
  { alt: "Cóctel azul en copa con cereza y naranja deshidratada", foto: coctelAzul },
  { alt: "Cóctel en vaso tiki con menta y naranja deshidratada", foto: coctelTiki },
  { alt: "Cóctel amarillo con hielo frappé, menta, arándanos y naranja", foto: coctelMaracuya },
]

export const historia = {
  parrafos: [
    "La Tribuna nace en Copiapó desde nuestra experiencia en Ají Rocoto, con la idea de llevar la sazón que nos caracteriza a nuevas preparaciones. Así creamos un espacio donde las parrillas, los sándwiches y la coctelería se encuentran con nuestra pasión por el deporte.",
    "Mantenemos la esencia de nuestros orígenes: comida sabrosa, atención cercana y el gusto de reunir a las personas alrededor de una buena mesa. La Tribuna es un lugar para compartir, celebrar y vivir cada partido con todo el sabor.",
  ],
  pilares: [
    { titulo: "Comida sabrosa", texto: "La sazón de Ají Rocoto en parrillas, sándwiches y cocina de la casa." },
    { titulo: "Atención cercana", texto: "Te recibimos como en casa, desde el café de la mañana hasta el último brindis." },
    { titulo: "Pasión por el deporte", texto: "Cada partido importante se vive en pantalla, con todo el sabor." },
  ],
}

export const clp = (n: number) => "$" + n.toLocaleString("es-CL")
