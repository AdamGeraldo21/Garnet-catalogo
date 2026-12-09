// Datos del catálogo. Para agregar un producto, añade un objeto a PRODUCTOS.
// - categoria: id de una entrada de CATEGORIAS
// - imagen (opcional): foto en /public, p. ej. './img/productos/mi-foto.webp'
// - mockup (opcional): maqueta personalizable (ver TIPOS_MOCKUP en components/Mockup.jsx)
// - colores (opcional): paleta de COLORES para la maqueta
// - tecnicas (opcional): técnicas de personalización disponibles
// - etiqueta (opcional): 'Más pedido' | 'Personalizable' | 'Nuevo'

export const EMPRESA = {
  nombre: 'Ganet Soluciones Empresariales S.R.L.',
  corto: 'Ganet',
  whatsapp: '18296874131',
  telefonos: ['(829) 687-4131', '(849) 262-0888'],
  email: 'solucionesganet@gmail.com',
  direccion: 'Residencial Tierra Llana, Bloque F6-3A, Alameda, Santo Domingo',
  rnc: '132-79298-1',
  ceo: 'Galvin Mercado',
}

const c = (nombre, hex) => ({ nombre, hex })

export const COLORES = {
  textil: [
    c('Blanco', '#F8FAFC'), c('Negro', '#111827'), c('Azul marino', '#1E3A5F'), c('Azul royal', '#1D4ED8'),
    c('Celeste', '#38BDF8'), c('Rojo', '#DC2626'), c('Verde', '#15803D'), c('Amarillo', '#FACC15'), c('Gris', '#9CA3AF'),
  ],
  pop: [
    c('Blanco', '#F8FAFC'), c('Negro', '#1F2937'), c('Azul', '#039EFF'), c('Rojo', '#E11D48'),
    c('Verde lima', '#7BB331'), c('Naranja', '#F97316'), c('Rosado', '#EC4899'), c('Turquesa', '#03E9FF'),
  ],
  metal: [
    c('Acero', '#CBD5E1'), c('Negro mate', '#1F2937'), c('Azul', '#039EFF'), c('Rojo', '#E11D48'),
    c('Verde', '#308527'), c('Blanco', '#F8FAFC'), c('Rosado', '#F472B6'),
  ],
  natural: [
    c('Crudo', '#EDE4D3'), c('Negro', '#1F2937'), c('Azul marino', '#1E3A5F'), c('Verde', '#308527'), c('Rojo', '#B91C1C'),
  ],
}

export const CATEGORIAS = [
  {
    id: 'pop',
    nombre: 'Artículos Personalizados (POP)',
    corto: 'Artículos POP',
    icono: 'Gift',
    color: 'from-ganet-lime to-ganet-green',
    acento: '#7BB331',
    imagen: './img/productos/po-02.webp',
    descripcion: 'Productos con tu marca para promociones y eventos que fortalecen tu imagen.',
  },
  {
    id: 'textil',
    nombre: 'Bordados y Serigrafía',
    corto: 'Bordados',
    icono: 'Shirt',
    color: 'from-ganet-green to-ganet-blue',
    acento: '#308527',
    imagen: './img/productos/te-02.webp',
    descripcion: 'Personalización de uniformes, ropa corporativa y textiles con acabado profesional.',
  },
  {
    id: 'stickers',
    nombre: 'Stickers Personalizados',
    corto: 'Stickers',
    icono: 'Sticker',
    color: 'from-ganet-cyan to-ganet-lime',
    acento: '#03E9FF',
    imagen: './img/productos/st-01.webp',
    descripcion: 'Diseño y producción de stickers adaptados a cada promoción y cliente.',
  },
  {
    id: 'dtf',
    nombre: 'DTF Textil',
    corto: 'DTF Textil',
    icono: 'Layers',
    color: 'from-ganet-blue to-ganet-lime',
    acento: '#039EFF',
    imagen: './img/productos/te-02.webp',
    descripcion: 'Transfers a todo color para cualquier tela: diseños con degradados y detalle fino, sin mínimos altos.',
  },
  {
    id: 'uvdtf',
    nombre: 'UV DTF',
    corto: 'UV DTF',
    icono: 'Sparkles',
    color: 'from-ganet-cyan to-ganet-blue',
    acento: '#03E9FF',
    imagen: './img/productos/po-02.webp',
    descripcion: 'Calcomanías UV con relieve y brillo para termos, tazas, vidrio, metal y superficies duras.',
  },
]

const TEC_TEXTIL = ['Bordado', 'Serigrafía', 'DTF', 'Sublimación']
const TEC_POP = ['Impresión full color', 'UV DTF', 'Serigrafía', 'Grabado láser']

export const PRODUCTOS = [
  // POP
  { id: 'po-01', categoria: 'pop', nombre: 'Tazas personalizadas', descripcion: 'Tazas de cerámica de 11 oz con tu logo o diseño a todo color. Ideales para regalos corporativos.', opciones: ['11 oz', '15 oz'], unidad: 'Unidad', etiqueta: 'Personalizable', icono: 'Coffee', imagen: './img/productos/po-01.webp', mockup: 'taza', colores: 'pop', tecnicas: ['Sublimación', 'Impresión full color'] },
  { id: 'po-02', categoria: 'pop', nombre: 'Termos y botellas', descripcion: 'Termos de acero inoxidable que conservan la temperatura, grabados con tu marca.', opciones: ['500 ml', '750 ml'], unidad: 'Unidad', etiqueta: 'Personalizable', icono: 'CupSoda', imagen: './img/productos/po-02.webp', mockup: 'termo', colores: 'metal', tecnicas: ['Grabado láser', 'Impresión full color'] },
  { id: 'po-03', categoria: 'pop', nombre: 'Bolígrafos promocionales', descripcion: 'Bolígrafos con tu marca impresa, el clásico infalible para ferias y eventos.', opciones: ['Plástico', 'Metálico'], unidad: 'Ciento', etiqueta: 'Más pedido', icono: 'PenTool', imagen: './img/productos/po-03.webp', mockup: 'boligrafo', colores: 'pop', tecnicas: TEC_POP },
  { id: 'po-04', categoria: 'pop', nombre: 'Libretas corporativas', descripcion: 'Libretas de tapa dura con elástico y cinta marcadora, con tu logo en portada.', opciones: ['A5', 'A6'], unidad: 'Unidad', etiqueta: 'Personalizable', icono: 'BookOpen', imagen: './img/productos/po-04.webp', mockup: 'libreta', colores: 'pop', tecnicas: ['Grabado láser', 'Impresión full color'] },
  { id: 'po-05', categoria: 'pop', nombre: 'Llaveros', descripcion: 'Llaveros acrílicos, metálicos o de cuero con tu logo.', opciones: ['Acrílico', 'Metálico', 'Cuero'], unidad: 'Unidad', icono: 'KeyRound', imagen: './img/productos/po-05.webp', mockup: 'llavero', colores: 'pop', tecnicas: TEC_POP },
  { id: 'po-06', categoria: 'pop', nombre: 'Bolsas ecológicas', descripcion: 'Tote bags de tela o non-woven con impresión, reutilizables y llamativas.', opciones: ['Tela', 'Non-woven'], unidad: 'Unidad', icono: 'ShoppingBag', imagen: './img/productos/po-06.webp', mockup: 'bolsa', colores: 'natural', tecnicas: ['Serigrafía', 'Sublimación'] },

  // Bordados y serigrafía
  { id: 'te-01', categoria: 'textil', nombre: 'Polos bordados', descripcion: 'Polo shirts corporativos en piqué con logo bordado en el pecho.', opciones: ['S', 'M', 'L', 'XL', 'XXL'], unidad: 'Unidad', etiqueta: 'Más pedido', icono: 'Shirt', mockup: 'polo', colores: 'textil', tecnicas: TEC_TEXTIL },
  { id: 'te-02', categoria: 'textil', nombre: 'T-shirts serigrafiados', descripcion: 'Camisetas 100% algodón con impresión serigráfica de alta duración.', opciones: ['S', 'M', 'L', 'XL', 'XXL'], unidad: 'Unidad', etiqueta: 'Personalizable', icono: 'Shirt', imagen: './img/productos/te-02.webp', mockup: 'camiseta', colores: 'textil', tecnicas: TEC_TEXTIL },
  { id: 'te-03', categoria: 'textil', nombre: 'Gorras bordadas', descripcion: 'Gorras de 6 paneles con bordado frontal y cierre ajustable.', opciones: ['Clásica', 'Trucker'], unidad: 'Unidad', icono: 'HardHat', mockup: 'gorra', colores: 'textil', tecnicas: ['Bordado', 'Serigrafía'] },
  { id: 'te-04', categoria: 'textil', nombre: 'Camisas de uniforme', descripcion: 'Camisas de manga larga con identidad de marca para tu equipo.', opciones: ['S', 'M', 'L', 'XL', 'XXL'], unidad: 'Unidad', icono: 'BadgeCheck', mockup: 'camisa', colores: 'textil', tecnicas: ['Bordado', 'Serigrafía'] },
  { id: 'te-05', categoria: 'textil', nombre: 'Delantales', descripcion: 'Para cocina, restaurantes y servicio, con bolsillo frontal y tu logo bordado.', opciones: ['Con bolsillo', 'Sin bolsillo'], unidad: 'Unidad', icono: 'ChefHat', mockup: 'delantal', colores: 'textil', tecnicas: ['Bordado', 'Serigrafía'] },

  // Stickers
  { id: 'st-01', categoria: 'stickers', nombre: 'Stickers troquelados', descripcion: 'Corte a la forma de tu diseño en vinil resistente al agua.', opciones: ['Mate', 'Brillante', 'Holográfico'], unidad: 'Ciento', etiqueta: 'Personalizable', icono: 'Sticker', imagen: './img/productos/st-01.webp', mockup: 'sticker', colores: 'pop', tecnicas: ['Impresión full color'] },
  { id: 'st-02', categoria: 'stickers', nombre: 'Etiquetas para productos', descripcion: 'Etiquetas en rollo para envases, frascos y empaques.', opciones: ['Redonda', 'Rectangular'], unidad: 'Rollo', etiqueta: 'Más pedido', icono: 'Tag', mockup: 'etiqueta', colores: 'pop', tecnicas: ['Impresión full color'] },
  { id: 'st-03', categoria: 'stickers', nombre: 'Rotulación de vehículos', descripcion: 'Vinil impreso o de corte para flotillas y vehículos de reparto.', opciones: ['Puertas', 'Vidrio trasero', 'Full wrap'], unidad: 'Proyecto', icono: 'Car', imagen: './img/productos/st-03.webp' },
  { id: 'st-04', categoria: 'stickers', nombre: 'Vinil para vitrinas', descripcion: 'Rotulación de cristales, vitrinas y señalización interior.', opciones: ['Esmerilado', 'Full color'], unidad: 'Pie²', etiqueta: 'Nuevo', icono: 'Store' },

  // DTF Textil
  { id: 'dt-01', categoria: 'dtf', nombre: 'Transfers DTF por metro', descripcion: 'Hoja DTF lista para planchar con todos tus diseños acomodados. Tú la aplicas o la aplicamos nosotros.', opciones: ['½ metro', '1 metro', 'Por diseño'], unidad: 'Metro', etiqueta: 'Nuevo', icono: 'Layers' },
  { id: 'dt-02', categoria: 'dtf', nombre: 'T-shirts con DTF', descripcion: 'Camisetas con impresión DTF a todo color, ideal para diseños con degradados, fotos y detalles finos.', opciones: ['S', 'M', 'L', 'XL', 'XXL'], unidad: 'Unidad', etiqueta: 'Más pedido', icono: 'Shirt', mockup: 'camiseta', colores: 'textil', tecnicas: ['DTF'] },
  { id: 'dt-03', categoria: 'dtf', nombre: 'Hoodies y sudaderas', descripcion: 'Sudaderas con capucha o cuello redondo con tu diseño en pecho, espalda o mangas.', opciones: ['S', 'M', 'L', 'XL', 'XXL'], unidad: 'Unidad', icono: 'Shirt' },
  { id: 'dt-04', categoria: 'dtf', nombre: 'Gorras con DTF', descripcion: 'Gorras con transfer DTF frontal a todo color, sin límite de colores en el diseño.', opciones: ['Clásica', 'Trucker'], unidad: 'Unidad', etiqueta: 'Personalizable', icono: 'HardHat', mockup: 'gorra', colores: 'textil', tecnicas: ['DTF'] },
  { id: 'dt-05', categoria: 'dtf', nombre: 'Uniformes deportivos', descripcion: 'Camisetas de equipo con nombre, número y patrocinadores en DTF resistente al lavado.', opciones: ['Con nombre y número', 'Solo logo'], unidad: 'Unidad', icono: 'BadgeCheck', mockup: 'camiseta', colores: 'textil', tecnicas: ['DTF'] },
  { id: 'dt-06', categoria: 'dtf', nombre: 'Tote bags con DTF', descripcion: 'Bolsas de tela con diseño a todo color, perfectas para eventos y regalos de marca.', opciones: ['Tela cruda', 'Tela negra'], unidad: 'Unidad', icono: 'ShoppingBag', mockup: 'bolsa', colores: 'natural', tecnicas: ['DTF'] },

  // UV DTF
  { id: 'uv-01', categoria: 'uvdtf', nombre: 'Calcomanías UV DTF para termos', descripcion: 'Diseño en relieve con acabado brillante que se adhiere a termos y botellas sin necesidad de calor.', opciones: ['Logo pequeño', 'Diseño envolvente'], unidad: 'Unidad', etiqueta: 'Más pedido', icono: 'CupSoda', mockup: 'termo', colores: 'metal', tecnicas: ['UV DTF'] },
  { id: 'uv-02', categoria: 'uvdtf', nombre: 'Calcomanías UV DTF para tazas', descripcion: 'Personaliza tazas de cerámica, vidrio o acero con colores vivos y resistentes al uso diario.', opciones: ['11 oz', '15 oz', 'Vaso de vidrio'], unidad: 'Unidad', etiqueta: 'Personalizable', icono: 'Coffee', mockup: 'taza', colores: 'pop', tecnicas: ['UV DTF'] },
  { id: 'uv-03', categoria: 'uvdtf', nombre: 'Etiquetas 3D con relieve', descripcion: 'Etiquetas con textura y brillo para envases, cajas y productos que quieren verse premium.', opciones: ['Redonda', 'Rectangular', 'Forma libre'], unidad: 'Ciento', etiqueta: 'Nuevo', icono: 'Tag', mockup: 'etiqueta', colores: 'pop', tecnicas: ['UV DTF'] },
  { id: 'uv-04', categoria: 'uvdtf', nombre: 'Libretas y agendas', descripcion: 'Portadas personalizadas con logo en relieve UV para regalos corporativos.', opciones: ['A5', 'A6'], unidad: 'Unidad', icono: 'BookOpen', mockup: 'libreta', colores: 'pop', tecnicas: ['UV DTF'] },
  { id: 'uv-05', categoria: 'uvdtf', nombre: 'Superficies duras', descripcion: 'Aplicación sobre vidrio, metal, madera, acrílico y plástico: placas, cajas, cascos, laptops y más.', opciones: ['Vidrio', 'Metal', 'Madera', 'Acrílico'], unidad: 'Unidad', icono: 'Sparkles' },
  { id: 'uv-06', categoria: 'uvdtf', nombre: 'Hoja UV DTF por metro', descripcion: 'Hoja con todos tus diseños listos para despegar y pegar. Ideal para emprendedores y revendedores.', opciones: ['A3', '½ metro', '1 metro'], unidad: 'Hoja / metro', icono: 'Layers' },
]

export const categoriaDe = (producto) => CATEGORIAS.find((c) => c.id === producto.categoria)
export const productoPorId = (id) => PRODUCTOS.find((p) => p.id === id)
export const coloresDe = (producto) => COLORES[producto.colores] || []
