// Carta de bar de La Tribuna (copiada de la carta de cócteles en PDF).
import type { Categoria } from "@/carta"

export const bar: Categoria[] = [
  { id: "autor", titulo: "Cócteles de autor", nota: "Creaciones de la casa", items: [
    { n: "La Naranja Mecánica", p: 9900, d: "Piña, naranja y maracuyá, realzada con ron Bacardí. Una explosión de sabores tropicales." },
    { n: "La Tribuna", p: 8900, d: "Maracuyá, pepino y menta con Gin Beefeater y el toque especial de la casa." },
    { n: "Sashenka Porras", p: 9900, d: "Pisco Tabernero, limón, zumo de piña, curaçao azul y sirope exclusivo de la casa." },
    { n: "Balón de Oro", p: 11500, d: "Whisky Jack Daniel's de manzana, zumo de mango, vermouth rosso y el toque secreto de la casa." },
    { n: "La Roja", p: 9900, d: "Pisco Tabernero, mix de naranja y piña, zumo de limón y jarabe de la casa." },
    { n: "La Vino Tinto", p: 11900, d: "Chicha, vino tinto y ron, con zumo de piña y maracuyá." },
    { n: "Leones Atacama", p: 8900, d: "Whisky Johnnie Walker, vermouth rosso, amaretto, zumo de piña y naranja." },
    { n: "Yin Yang", p: 7900, d: "Vodka Eristoff Black, cassis, Ramazzotti Violetto y agua tónica." },
    { n: "Adela", p: 11900, d: "Recomendado de la casa: mango, canela y whisky Jack Daniel's." },
  ]},
  { id: "tiki", titulo: "Cócteles Tiki", nota: "Tropicales", items: [
    { n: "Zombi", p: 8900, d: "Tres rones, zumo de piña, falernum, granadina, canela y pomelo." },
    { n: "Paradise Punch", p: 9900, d: "Ron Bacardí Dorado, zumo de piña, limón fresco y jarabe de la casa." },
    { n: "Jungle Bird", p: 6900, d: "Ron Havana Club Reserva, piña, Campari y jarabe de la casa." },
    { n: "Mai Thai", p: 7900, d: "Dos rones, orgeat de almendra, triple sec y syrup de la casa." },
    { n: "Painkiller", p: 8900, d: "Ron oscuro, zumo de piña, crema de coco, naranja y nuez moscada." },
    { n: "Blue Hawaiian", p: 7900, d: "Ron, curaçao azul, crema de coco y zumo de piña." },
  ]},
  { id: "tradicionales", titulo: "Cócteles tradicionales", nota: "", items: [
    { n: "Pisco Sour Tradicional", p: 5900 }, { n: "Pisco Sour Catedral", p: 8900 }, { n: "Pisco Sour Sabores", p: 11900 },
    { n: "New York Sour", p: 8900 }, { n: "Chilcano", p: 8900 }, { n: "Chilcano Sabores", p: 11900 },
    { n: "Mojito Cubano", p: 8900 }, { n: "Mojito Malibu", p: 8900 }, { n: "Mojito Sabores", p: 11900 }, { n: "Mojito Beer", p: 9900 },
    { n: "Caipiriña", p: 6000 }, { n: "Caipiriña Sabores", p: 8000 }, { n: "Piña Colada", p: 7900 },
    { n: "Daiquirí", p: 6000 }, { n: "Daiquirí Sabores", p: 8000 }, { n: "Tom Collins", p: 6900 },
    { n: "Negroni", p: 7900 }, { n: "Martini", p: 6500 }, { n: "Margarita", p: 8900 }, { n: "Algarrobina", p: 7900 },
    { n: "Clavo Oxidado", p: 7900 }, { n: "Vaina", p: 7900 }, { n: "Orgasmo", p: 7500 }, { n: "Campari", p: 7500 },
    { n: "Fernet", pd: "Consultar precio" },
  ]},
  { id: "spritz-mule", titulo: "Spritz y Mule", nota: "", items: [
    { n: "Ramazzotti Spritz", p: 7900 }, { n: "Ramazzotti Violetto", p: 7900 }, { n: "Aperol Spritz", p: 7900 },
    { n: "Saint Germain", p: 8900 }, { n: "Mimosa", p: 6500 },
    { n: "Moscow Mule", p: 11500 }, { n: "Pisco Mule", p: 11500 }, { n: "Jäger Mule", p: 12500 },
  ]},
  { id: "pisco", titulo: "Pisco", nota: "90 ml + bebida o agua con gas", items: [
    { n: "Alto del Carmen Etiqueta Negra 40°", p: 7900 }, { n: "Monte Fraile Especial 37°", p: 9900 },
    { n: "Portón Premium 40°", p: 9900 }, { n: "Montesierpe 37°", p: 8900 },
    { n: "Tabernero Peruano 37°", p: 7900 }, { n: "Cuatro Gallos 40°", p: 9900 },
  ]},
  { id: "ron", titulo: "Ron", nota: "90 ml + bebida o agua con gas", items: [
    { n: "Havana Club 7 Años", p: 9000 }, { n: "Cacique 500", p: 7600 }, { n: "Diplomático", p: 11900 },
    { n: "Pampero Aniversario", p: 13900 }, { n: "Santa Teresa Reserva", p: 10900 }, { n: "Santa Teresa Gran Reserva", p: 13900 },
  ]},
  { id: "gin", titulo: "Gin", nota: "90 ml + bebida o agua con gas · con Red Bull +$1.200", items: [
    { n: "Hendrick's", p: 12900 }, { n: "Bulldog", p: 12900 }, { n: "Beefeater", p: 7900 }, { n: "Beefeater Pink", p: 7900 },
  ]},
  { id: "vodka", titulo: "Vodka", nota: "90 ml + bebida o agua con gas", items: [
    { n: "Absolut", p: 7500 }, { n: "Absolut Mango", p: 8500 }, { n: "Absolut Raspberri", p: 8500 }, { n: "Absolut Pears", p: 8500 },
    { n: "Absolut Citron", p: 8500 }, { n: "Grey Goose", p: 12500 }, { n: "Stolichnaya", p: 8900 }, { n: "Eristoff Black", p: 6900 },
  ]},
  { id: "whisky", titulo: "Whisky", nota: "90 ml + bebida o agua con gas", items: [
    { n: "Johnnie Walker Red Label", p: 8900 }, { n: "Johnnie Walker Black Label", p: 12000 }, { n: "Johnnie Walker Double Black", p: 15900 },
    { n: "Johnnie Walker Gold Label", p: 16900 }, { n: "Johnnie Walker Green Label", p: 24900 }, { n: "Johnnie Walker Blue Label", p: 45000 },
    { n: "Johnnie Walker Blonde", p: 8000 }, { n: "Johnnie Walker Swing", p: 10900 },
    { n: "Jack Daniel's N°7", p: 9000 }, { n: "Jack Daniel's Honey", p: 9000 }, { n: "Jack Daniel's Apple", p: 9000 }, { n: "Jack Daniel's Fire", p: 9000 },
    { n: "Chivas 12 Años", p: 12900 }, { n: "Chivas 18 Años", p: 15900 }, { n: "Bulleit Bourbon", p: 10900 }, { n: "Buchanan's 18 Años", p: 15900 },
  ]},
  { id: "shots", titulo: "Tequila y pisco peruano", nota: "Shot 60 ml", items: [
    { n: "Don Julio", pd: "x1 $8.900 · x4 $32.900" }, { n: "Patrón", pd: "x1 $10.900 · x4 $41.900" },
    { n: "Olmeca", pd: "x1 $6.900 · x4 $25.900" }, { n: "José Cuervo", pd: "x1 $6.900 · x4 $25.900" },
    { n: "Pisco Portón Premium 40°", p: 13900 }, { n: "Pisco Montesierpe 37°", p: 8900 },
    { n: "Pisco Tabernero Peruano 37°", p: 8900 }, { n: "Pisco Cuatro Gallos 40°", p: 9900 },
  ]},
  { id: "cervezas", titulo: "Cervezas", nota: "", items: [
    { n: "Corona 330 ml", p: 4000 }, { n: "Cusqueña Lager 330 ml", p: 4000 }, { n: "Budweiser 330 ml", p: 4000 }, { n: "Heineken 330 ml", p: 4000 },
    { n: "Austral Lager 330 ml", p: 4500 }, { n: "Austral Calafate 330 ml", p: 4500 }, { n: "Kunstmann Torobayo 330 ml", p: 4500 },
    { n: "Kunstmann Gran Torobayo 500 ml", p: 7900 }, { n: "Cusqueña Lager 630 ml", p: 7500 }, { n: "Cusqueña Trigo 630 ml", p: 7500 },
    { n: "Cusqueña Negra 630 ml", p: 7500 }, { n: "Pilsen 630 ml", p: 7500 },
    { n: "Michelada / Chelada", p: 1000 },
    { n: "Michelada Mexicana", p: 2000, d: "Tabasco, salsa inglesa, pimienta, sal, merkén y limón." },
    { n: "Shot de limón", p: 1000 },
  ]},
]
