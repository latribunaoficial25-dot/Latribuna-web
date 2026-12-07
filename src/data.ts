// Datos del local. Edita aquí; la carta está en src/carta.ts.
import lomo from "@/assets/lomo.webp"
import parrilla from "@/assets/parrilla.webp"
import pollo from "@/assets/pollo.webp"
import torre from "@/assets/torre.webp"
import coctelAzul from "@/assets/coctel-azul.webp"
import coctelMaracuya from "@/assets/coctel-maracuya.webp"
import coctelTiki from "@/assets/coctel-tiki.webp"
import tEmpanada from "@/assets/titulares/empanada-mechada-queso.webp"
import tTiki from "@/assets/titulares/coctel-tiki.webp"
import tMarTierra from "@/assets/titulares/mar-y-tierra.webp"
import tAsado from "@/assets/titulares/asado-de-tira.webp"
import tEnquesada from "@/assets/titulares/enquesada.webp"
import tPollo from "@/assets/titulares/pollo-entero.webp"
import tParrilla from "@/assets/titulares/parrilla-2.webp"
import tAdela from "@/assets/titulares/adela.webp"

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

// Carrusel "Los titulares": fotos propias del local; nombre, descripción y precio tal como en la carta.
/** Capa de un sándwich/hamburguesa para la vista "desarmada": franja horizontal de la foto (en % del alto). */
export type Capa = { desde: number; hasta: number; nombre: string }
/**
 * Efecto del plato cuando está al centro (coordenadas en % de la foto):
 * - capas: se desarma por ingrediente (x = franja horizontal donde está el sándwich; base = donde empieza el pan de abajo, que no se mueve).
 * - gira: el plato gira lento.
 * - fuego: llama y humo en un punto (la punta de la canela).
 * - brasas: brasas bajo el plato (x/y del hueco del brasero) y humo sobre la carne.
 */
export type Efecto =
  | { tipo: "capas"; x: [number, number]; base: number; capas: Capa[] }
  | { tipo: "gira" }
  | { tipo: "fuego"; x: number; y: number }
  | { tipo: "brasas"; x: [number, number]; y: [number, number]; humo: [number, number] }
export type Titular = { nombre: string; categoria: string; desc: string; precio: number; desde?: boolean; foto: string; alt: string; tono: string; efecto?: Efecto }
export const titulares: Titular[] = [
  { nombre: "Parrilla para 2 Personas", categoria: "Parrillas", desc: "2 cortes de lomo liso, 2 trozos de costillar, ¼ pollo a la brasa, 1 longaniza, 2 chorizos parrilleros, ensalada mediana, papas fritas medianas y salsas de la casa.", precio: 38900, foto: tParrilla, alt: "Parrilla para dos con carnes, pollo, longaniza y chorizos", tono: "#c2502e", efecto: { tipo: "brasas", x: [24, 76], y: [83, 99], humo: [36, 70] } },
  { nombre: "Asado de Tira 400 g", categoria: "Carnes", desc: "Con 2 guarniciones a elección entre arroz, papas fritas, papas mayo, choclo mayo y ensalada surtida.", precio: 25900, foto: tAsado, alt: "Asado de tira con arroz y papas fritas", tono: "#b8612f" },
  { nombre: "Hamburguesa Enquesada", categoria: "Hamburguesas", desc: "Pan, hamburguesa, queso gauda, cheddar y queso blanco, pepinillo, tocino, aros de cebolla, papas al hilo, tártara, salsa BBQ y mayonesa.", precio: 12900, foto: tEnquesada, alt: "Hamburguesa con tres quesos, tocino y aros de cebolla", tono: "#d8962f", efecto: { tipo: "capas", x: [13, 64], base: 56.5, capas: [
    { desde: 14, hasta: 31, nombre: "Pan" },
    { desde: 31, hasta: 35.5, nombre: "Salsa BBQ y mayonesa" },
    { desde: 35.5, hasta: 40.5, nombre: "Aros de cebolla y papas al hilo" },
    { desde: 40.5, hasta: 44, nombre: "Pepinillo" },
    { desde: 44, hasta: 47.5, nombre: "Quesos gauda, cheddar y blanco" },
    { desde: 47.5, hasta: 52.5, nombre: "Hamburguesa" },
    { desde: 52.5, hasta: 56.5, nombre: "Tocino y tártara" },
  ] } },
  { nombre: "Sandwich Mar y Tierra", categoria: "Sándwiches", desc: "Lomo a la parrilla bañado en salsa blanca con champiñones, camarones y huancaína, en cama de lechuga. Con papas fritas.", precio: 13900, foto: tMarTierra, alt: "Sándwich de lomo con camarones, champiñones y papas fritas", tono: "#c98a3a", efecto: { tipo: "capas", x: [9, 74], base: 69, capas: [
    { desde: 2, hasta: 48.5, nombre: "Pan" },
    { desde: 48.5, hasta: 53.5, nombre: "Camarones y champiñones" },
    { desde: 53.5, hasta: 57.5, nombre: "Salsa blanca y huancaína" },
    { desde: 57.5, hasta: 64.5, nombre: "Lomo a la parrilla" },
    { desde: 64.5, hasta: 69, nombre: "Lechuga" },
  ] } },
  { nombre: "Pollo Entero", categoria: "Pollo a la brasa", desc: "Acompañado de papas fritas y ensalada surtida familiar.", precio: 29900, foto: tPollo, alt: "Pollo entero a la brasa con papas fritas y ensalada", tono: "#c46a28", efecto: { tipo: "gira" } },
  { nombre: "Empanada Mechada Queso", categoria: "Empanadas", desc: "Rellena de carne mechada y queso.", precio: 3200, foto: tEmpanada, alt: "Empanada de mechada con queso", tono: "#c8913f" },
  { nombre: "Adela", categoria: "Cóctel de autor", desc: "Recomendado de la casa: mango, canela y whisky Jack Daniel's.", precio: 11900, foto: tAdela, alt: "Cóctel Adela de la casa", tono: "#e0a23a", efecto: { tipo: "fuego", x: 73, y: 6 } },
  { nombre: "Cócteles Tiki", categoria: "Coctelería", desc: "Zombi, Paradise Punch, Jungle Bird, Mai Thai, Painkiller y Blue Hawaiian.", precio: 6900, desde: true, foto: tTiki, alt: "Cóctel tiki de la casa", tono: "#3fa58a" },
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
