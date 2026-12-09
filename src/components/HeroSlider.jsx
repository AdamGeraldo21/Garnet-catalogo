import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, ClipboardList } from 'lucide-react'
import Icono from './Icono'
import { useCotizacion } from '../context/Cotizacion'

// Cada diapositiva: texto a la izquierda y una foto grande a la derecha con un dato real.
const SLIDES = [
  {
    id: 'todo',
    etiqueta: `Catálogo ${new Date().getFullYear()}`,
    titulo: ['Tu marca en todo,', 'personalizada a tu medida.'],
    texto: 'Artículos POP, bordados, stickers, DTF textil y UV DTF. Productos personalizados para promocionar tu empresa.',
    foto: './img/productos/po-01.webp',
    recorte: false,
    pie: 'Productos personalizados con tu marca',
    dato: { icono: 'Boxes', valor: '5 líneas', texto: 'de productos personalizados' },
    cta: { to: '/catalogo', label: 'Explorar catálogo' },
  },
  {
    id: 'marca',
    etiqueta: 'Personalización',
    titulo: ['Tu marca,', 'en todo lo que usas.'],
    texto: 'Polos bordados, tazas, termos, gorras y stickers. Elige el color, sube tu logo y mira cómo queda antes de pedirlo.',
    foto: './img/productos/st-01.webp',
    pie: 'Stickers troquelados con logo',
    dato: { icono: 'Palette', valor: 'Bordado y serigrafía', texto: 'sublimación y grabado láser' },
    cta: { to: '/personaliza', label: 'Personalizar ahora' },
  },
  {
    id: 'dtf',
    etiqueta: 'DTF Textil',
    titulo: ['Diseños a todo color,', 'en cualquier tela.'],
    texto: 'T-shirts, hoodies, gorras y uniformes con transfers DTF: degradados, fotos y detalles finos que resisten el lavado.',
    foto: './img/productos/te-02.webp',
    recorte: false,
    pie: 'Camisetas personalizadas con DTF',
    dato: { icono: 'Layers', valor: 'Sin límite de colores', texto: 'desde una sola pieza' },
    cta: { to: '/catalogo/dtf', label: 'Ver DTF Textil' },
  },
  {
    id: 'uvdtf',
    etiqueta: 'UV DTF',
    titulo: ['Relieve y brillo', 'en termos, tazas y más.'],
    texto: 'Calcomanías UV DTF que se adhieren a vidrio, metal, madera y acrílico. Sin calor, con acabado premium.',
    foto: './img/productos/po-02.webp',
    pie: 'Termos personalizados con UV DTF',
    dato: { icono: 'Sparkles', valor: 'Acabado 3D', texto: 'resistente al agua y al uso diario' },
    cta: { to: '/catalogo/uvdtf', label: 'Ver UV DTF' },
  },
]

const DURACION = 7000

export default function HeroSlider() {
  const { abrir } = useCotizacion()
  const [actual, setActual] = useState(0)
  const toque = useRef(null)
  const [giro, setGiro] = useState({ x: 0, y: 0 })
  const s = SLIDES[actual]

  const ir = (n) => setActual((n + SLIDES.length) % SLIDES.length)

  // Avanza solo; cada cambio manual reinicia el temporizador.
  useEffect(() => {
    const t = setTimeout(() => ir(actual + 1), DURACION)
    return () => clearTimeout(t)
  }, [actual])

  return (
    <section
      className="relative isolate overflow-hidden bg-ganet-ink pb-24 pt-28 text-white lg:pb-32 lg:pt-36"
      onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (toque.current ?? 0)
        if (Math.abs(dx) > 50) ir(actual + (dx < 0 ? 1 : -1))
      }}
    >
      {/* Fondo: cuadrícula sutil y manchas de color de la marca en movimiento */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -left-32 top-10 h-[26rem] w-[26rem] animate-float-lento rounded-full bg-ganet-cyan/25 blur-[110px]" />
        <div className="absolute right-[-8rem] top-[-6rem] h-[30rem] w-[30rem] animate-glow rounded-full bg-ganet-blue/40 blur-[120px]" />
        <div className="absolute bottom-[-10rem] left-1/3 h-[24rem] w-[24rem] animate-float rounded-full bg-ganet-lime/20 blur-[110px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 md:px-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 2xl:px-6">
        {/* Texto */}
        <div key={s.id} className="min-w-0">
          <p className="flex animate-fade-up items-center gap-3 text-sm font-medium text-ganet-sky">
            <span className="h-px w-8 bg-current opacity-60" />
            {s.etiqueta}
          </p>
          <h1 className="mt-6 animate-fade-up font-display text-4xl font-extrabold leading-[1.05] tracking-tight [animation-delay:80ms] sm:text-5xl lg:text-[3.9rem]">
            {s.titulo[0]} <span className="text-gradient text-ganet-sky">{s.titulo[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-slate-300 [animation-delay:160ms] sm:text-lg">{s.texto}</p>
          <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
            <Link to={s.cta.to} className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-ganet-ink transition hover:bg-ganet-sky hover:text-white">
              {s.cta.label}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <button onClick={abrir} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white/5">
              <ClipboardList className="h-4 w-4" />
              Pedir cotización
            </button>
          </div>

          {/* Indicadores con barra de progreso */}
          <div className="mt-12 flex items-center gap-2">
            {SLIDES.map((sl, i) => (
              <button
                key={sl.id}
                onClick={() => ir(i)}
                aria-label={`Ir a ${sl.etiqueta}`}
                className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ${i === actual ? 'w-12 bg-white/25' : 'w-1.5 bg-white/30 hover:bg-white/60'}`}
              >
                {i === actual && (
                  <span key={actual} className="absolute inset-0 origin-left animate-progreso rounded-full bg-gradient-to-r from-ganet-cyan to-ganet-lime" style={{ animationDuration: `${DURACION}ms` }} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Foto */}
        <div
          className="relative mx-auto w-full max-w-lg [perspective:1200px] lg:max-w-none"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            setGiro({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 10 })
          }}
          onMouseLeave={() => setGiro({ x: 0, y: 0 })}
        >
          <div className="relative transition-transform duration-300 ease-out" style={{ transform: `rotateX(${giro.x}deg) rotateY(${giro.y}deg)` }}>
          {/* Halo y tarjeta de fondo para dar profundidad */}
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-ganet-sky/20 blur-3xl" />
          <div aria-hidden className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rotate-2 rounded-[2rem] border border-white/10 bg-white/5" />

          <div className="relative aspect-[5/4] max-h-[min(30rem,62vh)] w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-white to-slate-200 shadow-2xl shadow-black/30 ring-1 ring-white/10">
            {SLIDES.map((sl, i) => (
              <img
                key={sl.id}
                src={sl.foto}
                alt={sl.pie}
                className={`absolute inset-0 h-full w-full transition-all duration-[1200ms] ease-out ${
                  sl.recorte === false ? 'object-contain p-8 mix-blend-multiply sm:p-10' : 'object-cover'
                } ${i === actual ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
              />
            ))}
            <div className={`absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent transition-opacity duration-700 ${s.recorte === false ? 'opacity-0' : 'opacity-100'}`} />
            <p key={`p-${s.id}`} className="absolute bottom-5 right-5 hidden animate-fade-up whitespace-nowrap sm:block rounded-full bg-ganet-ink/60 px-3 py-1 text-right text-xs font-medium text-white backdrop-blur-sm sm:text-sm">{s.pie}</p>
          </div>

          <div key={`d-${s.id}`} className="absolute -bottom-6 -left-4 flex max-w-[16rem] animate-fade-up items-center gap-3 rounded-2xl bg-white p-4 text-ganet-ink shadow-xl shadow-black/20 [animation-delay:200ms] sm:-left-8">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-ganet-blue">
              <Icono nombre={s.dato.icono} className="h-5 w-5" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-sm font-bold">{s.dato.valor}</span>
              <span className="text-xs text-slate-500">{s.dato.texto}</span>
            </span>
          </div>
          </div>
        </div>
      </div>

      {/* Flechas a los lados */}
      {[
        { dir: -1, Icono: ChevronLeft, lado: 'left-3 xl:left-8', label: 'Anterior' },
        { dir: 1, Icono: ChevronRight, lado: 'right-3 xl:right-8', label: 'Siguiente' },
      ].map(({ dir, Icono: I, lado, label }) => (
        <button
          key={dir}
          onClick={() => ir(actual + dir)}
          aria-label={label}
          className={`absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 text-white transition hover:border-white hover:bg-white hover:text-ganet-ink md:grid ${lado}`}
        >
          <I className="h-5 w-5" />
        </button>
      ))}

      <svg className="absolute inset-x-0 bottom-0 h-12 w-full text-slate-50 sm:h-16" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0,64 C360,120 1080,0 1440,56 L1440,100 L0,100 Z" />
      </svg>
    </section>
  )
}
