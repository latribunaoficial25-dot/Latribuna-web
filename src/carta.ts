// Carta real de La Tribuna (copiada de carta-la-tribuna.netlify.app).
// p = precio en CLP; pd = precio con variantes (texto).
export type Item = { n: string; p?: number; pd?: string; d?: string }
export type Categoria = { id: string; titulo: string; nota: string; items: Item[] }

export const carta: Categoria[] = [
 {
  "id": "sandwich-carne",
  "titulo": "Sandwich de Carne",
  "nota": "Todos van con pan ciabatta",
  "items": [
   {
    "n": "Lomo Allyson",
    "p": 13900,
    "d": "Lomo a la parrilla bañado en salsa blanca con camarones, en cama de lechuga. Acompañado de papas fritas."
   },
   {
    "n": "Mar y Tierra",
    "p": 13900,
    "d": "Lomo a la parrilla bañado en salsa blanca con champiñones, camarones y huancaína, en cama de lechuga. Con papas fritas."
   },
   {
    "n": "Milanesa",
    "p": 9900,
    "d": "Crocante filete de carne empanizado en cama de lechuga, mayonesa y papas al hilo. Con papas fritas."
   },
   {
    "n": "Lomo Salteado",
    "p": 10900,
    "d": "Carne al wok salteada con cebolla, tomate y especias peruanas, en cama de lechuga con mayonesa. Con papas fritas."
   },
   {
    "n": "Asado de Carne",
    "p": 9900,
    "d": "Carne al jugo condimentada con especias peruanas, salsa criolla y salsas de la casa."
   },
   {
    "n": "La Tribuna",
    "p": 9900,
    "d": "Sabroso asado de carne, queso y guacamole."
   },
   {
    "n": "Mechada Stragonof",
    "p": 10900,
    "d": "Carne mechada bañada en salsa blanca con champiñones, en cama de lechuga, papas al hilo y queso gauda."
   },
   {
    "n": "Lomo a lo Pobre Chileno",
    "p": 12900,
    "d": "Lomo a la parrilla, cebolla salteada, huevo frito y salsas de la casa. Con papas fritas."
   },
   {
    "n": "Lomo a lo Pobre Peruano",
    "p": 12900,
    "d": "Lomo a la parrilla, plátano frito, huevo frito y salsas de la casa. Con papas fritas."
   },
   {
    "n": "Churrasco Italiano",
    "p": 8900,
    "d": "Lomo liso acompañado de tomate, palta y mayonesa."
   },
   {
    "n": "Suizo",
    "p": 10900,
    "d": "Lomo liso con tomate, queso, jamón, tocino, palta y mayonesa."
   },
   {
    "n": "Chacarero",
    "p": 9900,
    "d": "Lomo liso con palta, cebolla, ají verde, poroto, tomate y mayonesa."
   },
   {
    "n": "Barros Luco",
    "p": 8900,
    "d": "Lomo liso con queso fundido."
   }
  ]
 },
 {
  "id": "sandwich-pollo",
  "titulo": "Sandwich de Pollo",
  "nota": "Todos van con pan ciabatta",
  "items": [
   {
    "n": "Pollo Achorado",
    "p": 11900,
    "d": "Crujiente pollo con tomate, papas al hilo, mayonesa La Tribuna y crema de ají amarillo, en cama de lechuga. Con papas fritas."
   },
   {
    "n": "Pollo a la Brasa",
    "p": 9900,
    "d": "Pollo a la brasa peruano con tomate, papas al hilo y mayonesa, en cama de lechuga. Con papas fritas."
   },
   {
    "n": "El Rey de la Tribuna",
    "p": 12900,
    "d": "Pollo a la parrilla con tomate, palta, ensalada dulce, papas al hilo, crema de ají amarillo y mayonesa, en cama de lechuga."
   },
   {
    "n": "Milanesa de Pollo",
    "p": 9900,
    "d": "Milanesa de pollo en cama de lechuga, papas al hilo y salsas de la casa. Con papas fritas."
   },
   {
    "n": "Pollo Suizo",
    "p": 9900,
    "d": "Pechuga a la parrilla con tomate, queso, palta, jamón y tocino."
   }
  ]
 },
 {
  "id": "sandwich-pescado",
  "titulo": "Sandwich de Pescado",
  "nota": "Todos van con pan ciabatta",
  "items": [
   {
    "n": "Pescado a lo Macho",
    "p": 13900,
    "d": "Pescado frito bañado en salsa madre de mix de mariscos, papas al hilo y salsa de aceituna, en cama de lechuga."
   },
   {
    "n": "Rey Marino",
    "p": 9900,
    "d": "Pescado frito con salsa criolla en cama de lechuga."
   },
   {
    "n": "Dulce Salmón",
    "p": 13900,
    "d": "Salmón a la parrilla, queso gauda, pepinillo, cebolla acaramelada y papas al hilo, en cama de lechuga."
   },
   {
    "n": "Rey Salmón",
    "p": 13900,
    "d": "Salmón a la parrilla con ensalada dulce, palta, crema tocineta y mayonesa, en cama de lechuga."
   }
  ]
 },
 {
  "id": "sandwich-vegetariano",
  "titulo": "Sandwich Vegetariano",
  "nota": "Todos van con pan ciabatta",
  "items": [
   {
    "n": "Sandwich Vegetariano",
    "p": 9900,
    "d": "Salteado de verduras con champiñones grillados. Con papas fritas."
   }
  ]
 },
 {
  "id": "hamburguesas",
  "titulo": "Hamburguesas",
  "nota": "Todas vienen con papas fritas",
  "items": [
   {
    "n": "Callejera",
    "p": 10900,
    "d": "Pan, hamburguesa, tomate, queso, guacamole, papas al hilo, crema de rocoto, tártara y mayonesa, en cama de lechuga."
   },
   {
    "n": "Clásica",
    "p": 9900,
    "d": "Pan, hamburguesa, tomate, pepinillo, queso, papas al hilo y mayonesa, en cama de lechuga."
   },
   {
    "n": "Del Barrio",
    "p": 10900,
    "d": "Pan, hamburguesa, huevo frito, queso, papas al hilo y mayonesa, en cama de lechuga."
   },
   {
    "n": "Royal",
    "p": 12900,
    "d": "Pan, hamburguesa, huevo frito, queso, jamón, papas al hilo y salsas de la casa."
   },
   {
    "n": "Enquesada",
    "p": 12900,
    "d": "Pan, hamburguesa, queso gauda, queso cheddar, queso blanco, pepinillo, tocino, aros de cebolla, papas al hilo, tártara, salsa BBQ y mayonesa."
   },
   {
    "n": "Italiana",
    "p": 9900,
    "d": "Pan, hamburguesa, tomate, palta y mayonesa."
   }
  ]
 },
 {
  "id": "tablas",
  "titulo": "Tablas",
  "nota": "Para compartir",
  "items": [
   {
    "n": "Alitas Bruce Lee",
    "p": 9900,
    "d": "Alitas bañadas en salsa picante con papas fritas (6 unidades)."
   },
   {
    "n": "Alitas de Media Cancha",
    "p": 9900,
    "d": "Alitas bañadas en salsa BBQ con papas fritas (6 unidades)."
   },
   {
    "n": "Alitas Acevichadas",
    "p": 14900,
    "d": "Alitas bañadas en salsa acevichada con yuca frita (6 unidades)."
   },
   {
    "n": "Alitas Broaster",
    "p": 7900
   },
   {
    "n": "Papas Champi Mixta",
    "p": 20900,
    "d": "Trozos de carne, pollo y champiñones en salsa blanca, con papas fritas."
   },
   {
    "n": "Parrilla Marina",
    "p": 34900,
    "d": "3 tentáculos de pulpo, 5 calamares, 5 camarones, 4 pinzas de jaiba y 2 ostiones, con papas salteadas."
   },
   {
    "n": "Brochetas Mixtas",
    "p": 29900,
    "d": "3 brochetas de carne/pollo y 3 brochetas de salmón/camarón, con papas rústicas."
   },
   {
    "n": "Camarones al Pil Pil",
    "p": 17900,
    "d": "Camarones marinados y bañados al pil pil, con papas rústicas."
   },
   {
    "n": "Chorrillana Mixta",
    "p": 24900,
    "d": "Trozos de lomo liso, pollo, camarón, chorizo, vianesa, cebolla, papas fritas y huevo frito."
   },
   {
    "n": "Salchipapa La Peruanita",
    "p": 11900,
    "d": "Cama de lechuga con papas fritas, vianesa en rodajas, huevo revuelto y salsas de la casa."
   },
   {
    "n": "Tabla Quesadillas",
    "p": 19900,
    "d": "Mix de quesadillas: pollo, queso, choclo y mayonesa · mechada, cebollín, choclo y queso · mariscos en salsa a lo macho, queso y salsa de aceituna."
   }
  ]
 },
 {
  "id": "parrilla",
  "titulo": "Parrilla",
  "nota": "Para compartir",
  "items": [
   {
    "n": "Parrilla para 2 Personas",
    "p": 38900,
    "d": "Incluye: 2 cortes de lomo liso, 2 trozos de costillar, ¼ pollo a la brasa, 1 longaniza, 2 chorizos parrilleros, ensalada mediana, papas fritas medianas y salsas de la casa."
   },
   {
    "n": "Parrilla para 4 Personas",
    "p": 60900,
    "d": "Incluye: 4 cortes de lomo liso, 4 trozos de costillar, ½ pollo a la brasa, 2 longanizas, 2 chorizos parrilleros, ensalada familiar, papas fritas familiares y salsas de la casa."
   }
  ]
 },
 {
  "id": "triples",
  "titulo": "Triples y Pan Tostado",
  "nota": "",
  "items": [
   {
    "n": "Triple 1",
    "p": 8500,
    "d": "Pan de molde, pollo mayo, jamón, palta y tomate."
   },
   {
    "n": "Triple 2",
    "p": 7500,
    "d": "Pan de molde, palta, huevo cocido y jamón."
   },
   {
    "n": "Triple 3",
    "p": 8500,
    "d": "Pan de molde, huevo, pollo, jamón y palta."
   },
   {
    "n": "Pan Tostado Ave Palta",
    "p": 7500
   },
   {
    "n": "Pan Tostado Ave Mayo",
    "p": 7500
   },
   {
    "n": "Pan Tostado Ave Pimentón",
    "p": 7500
   }
  ]
 },
 {
  "id": "promociones",
  "titulo": "Promociones",
  "nota": "",
  "items": [
   {
    "n": "¼ Pollo a la Brasa",
    "p": 12900,
    "d": "Acompañado de papas fritas y ensalada surtida individual."
   },
   {
    "n": "½ Pollo a la Brasa",
    "p": 18900,
    "d": "Acompañado de papas fritas y ensalada surtida mediana."
   },
   {
    "n": "Pollo Entero",
    "p": 29900,
    "d": "Acompañado de papas fritas y ensalada surtida familiar."
   },
   {
    "n": "Mostrito ¼",
    "p": 15900,
    "d": "Acompañado de papas fritas, ensalada surtida y arroz chaufa misio individual."
   },
   {
    "n": "Mostrito Pollo Entero",
    "p": 35900,
    "d": "Acompañado de papas fritas, ensalada surtida y arroz chaufa misio familiar."
   },
   {
    "n": "Costillar BBQ",
    "p": 15900,
    "d": "Acompañado de papas fritas y ensalada surtida individual."
   },
   {
    "n": "Costillar BBQ Mostrito",
    "p": 18900,
    "d": "Acompañado de papas fritas, ensalada surtida y arroz chaufa misio individual."
   },
   {
    "n": "Lomo Vetado 250 g",
    "p": 23900,
    "d": "2 guarniciones a elección entre: arroz, papas fritas, papas mayo, choclo mayo y ensalada surtida."
   },
   {
    "n": "Asado de Tira 400 g",
    "p": 25900,
    "d": "2 guarniciones a elección entre: arroz, papas fritas, papas mayo, choclo mayo y ensalada surtida."
   }
  ]
 },
 {
  "id": "empanadas",
  "titulo": "Empanadas y Patacones",
  "nota": "",
  "items": [
   {
    "n": "Empanada Jamón Queso",
    "p": 3200
   },
   {
    "n": "Empanada Carne Mechada",
    "p": 3200
   },
   {
    "n": "Empanada Pollo",
    "p": 3200
   },
   {
    "n": "Empanada Pabellón",
    "p": 3600
   },
   {
    "n": "Empanada Mechada Queso",
    "p": 3200
   },
   {
    "n": "Empanada Pollo Queso",
    "p": 3200
   },
   {
    "n": "Empanada Mariscos Queso",
    "p": 4000
   },
   {
    "n": "Patacón La Malandra",
    "p": 11900,
    "d": "Lechuga, carne, cerdo, pollo, tocino, queso, palta, huevo y salsa rosada."
   },
   {
    "n": "Patacón Manao",
    "p": 10900,
    "d": "Lechuga, carne mechada, tocino, jamón, huevo, queso, palta, zanahoria rallada y repollo."
   }
  ]
 },
 {
  "id": "venezolano",
  "titulo": "Rincón Venezolano",
  "nota": "Cachapas y arepas",
  "items": [
   {
    "n": "Cachapa La Fresita",
    "p": 8900,
    "d": "Rellena de queso blanco y nata."
   },
   {
    "n": "Cachapa Perucha",
    "p": 11900,
    "d": "Lomo saltado con queso blanco."
   },
   {
    "n": "Cachapa Vergataria",
    "p": 11900,
    "d": "Cerdo al cilindro, queso blanco y nata."
   },
   {
    "n": "Cachapa a la Brasa",
    "p": 11900,
    "d": "Trozos de pollo a la brasa, queso amarillo y palta."
   },
   {
    "n": "Arepa Reina Pepiada",
    "p": 7900,
    "d": "Pollo deshilachado, cebolla, palta, cilantro y mayonesa."
   },
   {
    "n": "Arepa Pelúa",
    "p": 8900,
    "d": "Carne mechada y queso amarillo."
   },
   {
    "n": "Arepa Pabellón",
    "p": 10900,
    "d": "Carne mechada, porotos negros, plátano frito y queso."
   },
   {
    "n": "Arepa Perico",
    "p": 6900,
    "d": "Huevo, cebolla y tomate revuelto, con queso rallado."
   }
  ]
 },
 {
  "id": "agregados",
  "titulo": "Agregados y Ensaladas",
  "nota": "",
  "items": [
   {
    "n": "Chorizo",
    "p": 3000
   },
   {
    "n": "Longaniza",
    "p": 4000
   },
   {
    "n": "Vianesa",
    "p": 2500
   },
   {
    "n": "Tocino",
    "p": 3000
   },
   {
    "n": "Jamón",
    "p": 2000
   },
   {
    "n": "Carne Mechada",
    "p": 6500
   },
   {
    "n": "½ Palta",
    "p": 2000
   },
   {
    "n": "1 Palta",
    "p": 4000
   },
   {
    "n": "Plátano Maduro",
    "p": 3000
   },
   {
    "n": "Ensalada Tomate Palta",
    "p": 5900
   },
   {
    "n": "Ensalada Palmito Palta",
    "p": 6500
   },
   {
    "n": "Ensalada Choclo, Tomate, Palta y Palmito",
    "p": 7900
   },
   {
    "n": "Ensalada Palmito, Palta, Choclo, Lechuga, Brócoli y Coliflor",
    "p": 7900
   }
  ]
 },
 {
  "id": "cafeteria",
  "titulo": "Cafetería",
  "nota": "Café de grano fuerte",
  "items": [
   {
    "n": "Cortado",
    "pd": "Simple $2.900 · Doble $3.900",
    "d": "Café de grano, mitad leche entera o descremada, con un toque de canela en polvo."
   },
   {
    "n": "Expresso",
    "pd": "Simple $2.900 · Doble $3.800",
    "d": "Carga larga de café."
   },
   {
    "n": "Capuchino",
    "pd": "Simple $3.850 · Grande $4.750",
    "d": "Expresso combinado con leche vaporizada y crema chantilly."
   },
   {
    "n": "Capuccino Syrup",
    "p": 5900,
    "d": "Sabor caramelo, vainilla o coco."
   },
   {
    "n": "Mocachino",
    "pd": "Simple $3.850 · Grande $4.750",
    "d": "Carga simple de expresso con chocolate y leche, decorado con crema chantilly y chispas de chocolate."
   },
   {
    "n": "Chocolate Caliente",
    "p": 4950
   },
   {
    "n": "Tinto",
    "p": 3800,
    "d": "Café de grano suave."
   },
   {
    "n": "Americano",
    "p": 3850
   },
   {
    "n": "Chocolate Helado",
    "p": 6500,
    "d": "Chocolate con leche acompañado de helado de chocolate."
   },
   {
    "n": "Café Helado",
    "p": 6500,
    "d": "Café con leche acompañado de helado de vainilla y chocolate."
   },
   {
    "n": "Copa de Helado",
    "p": 7500,
    "d": "3 bolas de helado."
   }
  ]
 },
 {
  "id": "cafe-licor",
  "titulo": "Café con Licor",
  "nota": "Chico $3.200 · Grande $5.900",
  "items": [
   {
    "n": "Café Huila",
    "pd": "$3.200 / $5.900",
    "d": "Leche condensada, Baileys, licor de café, café de grano suave, chantilly y almendras."
   },
   {
    "n": "Amareto",
    "pd": "$3.200 / $5.900",
    "d": "Leche condensada, licor de amaretto y café de grano suave."
   },
   {
    "n": "Irlandés",
    "pd": "$3.200 / $5.900",
    "d": "Café de grano fuerte, whisky y crema chantilly."
   },
   {
    "n": "Chinquiquira",
    "pd": "$3.200 / $5.900",
    "d": "Granadina, licor de cereza, café de grano suave y crema chantilly."
   }
  ]
 },
 {
  "id": "jugos",
  "titulo": "Jugos y Limonadas",
  "nota": "",
  "items": [
   {
    "n": "Jugos Naturales",
    "pd": "C/agua $4.200 · C/leche $4.600",
    "d": "Frutilla, frambuesa, arándano, melón, piña, mango o maracuyá."
   },
   {
    "n": "Limonadas (vaso)",
    "p": 4200,
    "d": "Tradicional, menta o menta-jengibre."
   },
   {
    "n": "Chicha Morada (vaso)",
    "p": 4500
   },
   {
    "n": "Limonadas (jarra)",
    "p": 10900,
    "d": "Tradicional, menta o menta-jengibre."
   },
   {
    "n": "Chicha Morada (jarra)",
    "p": 10900
   }
  ]
 },
 {
  "id": "bebidas",
  "titulo": "Bebidas",
  "nota": "",
  "items": [
   {
    "n": "Coca Cola / Zero · Fanta · Sprite / Zero",
    "p": 3000,
    "d": "350 ml"
   },
   {
    "n": "Inca Kola",
    "p": 3500,
    "d": "600 ml"
   },
   {
    "n": "Agua con gas / sin gas",
    "p": 2500,
    "d": "330 ml"
   },
   {
    "n": "Malta · Frescolita",
    "p": 3000
   },
   {
    "n": "Tónica Mr Perkins (Clásica, Pink o Blossom)",
    "p": 4500,
    "d": "200 ml"
   },
   {
    "n": "Red Bull",
    "p": 3800,
    "d": "250 ml"
   },
   {
    "n": "Ginger Ale",
    "p": 3000
   }
  ]
 },
 {
  "id": "dulcito",
  "titulo": "Rincón Dulcito",
  "nota": "Postres de la casa",
  "items": [
   {
    "n": "Crema Volteada",
    "p": 6500
   },
   {
    "n": "Torta Tres Leches",
    "p": 7200
   },
   {
    "n": "Torta Chocomanjar",
    "p": 7200
   },
   {
    "n": "Pie de Limón",
    "p": 6500
   },
   {
    "n": "Tiramisú",
    "p": 6500
   },
   {
    "n": "Suspiro Limeño",
    "p": 6500
   }
  ]
 }
]
