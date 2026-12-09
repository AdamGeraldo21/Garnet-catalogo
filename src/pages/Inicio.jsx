import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, ClipboardList, MessageCircle, Send, Truck } from 'lucide-react'
import HeroSlider from '../components/HeroSlider'
import ProductoCard from '../components/ProductoCard'
import Mockup from '../components/Mockup'
import Icono from '../components/Icono'
import isotipo from '../assets/logo-mark.png'
import { Contador, Reveal, Titulo } from '../components/Animados'
import { CATEGORIAS, COLORES, EMPRESA, PRODUCTOS, productoPorId } from '../data/catalogo'
import { abrirWhatsapp, useCotizacion } from '../context/Cotizacion'

export default function Inicio() {
  return (
    <>
      <HeroSlider />
      <Cinta />
      <Presentacion />
      <Destacados />
      <PersonalizaEnVivo />
      <Cifras />
      <ComoCotizar />
      <LlamadoFinal />
    </>
  )
}

// Cinta tipográfica: nombres de las líneas en grande, alternando relleno y contorno.
const VENTAJAS = [
  { icono: 'Boxes', titulo: 'Todo personalizado', texto: 'POP, bordados, stickers, DTF y UV DTF' },
  { icono: 'Palette', titulo: 'Con tu marca', texto: 'Bordado, serigrafía, DTF, UV DTF y grabado' },
  { icono: 'Truck', titulo: 'Entrega a tu empresa', texto: 'Coordinamos el envío por ti' },
  { icono: 'MessageCircle', titulo: 'Cotiza por WhatsApp', texto: 'Envía tu lista y recibe precios' },
]

const FRASES = ['Tu marca', 'A todo color', 'Desde una pieza', 'Hecho en RD', 'Listo para tu empresa']

function Cinta() {
  const lineas = [...CATEGORIAS, ...CATEGORIAS, ...CATEGORIAS]
  const frases = [...FRASES, ...FRASES, ...FRASES, ...FRASES, ...FRASES, ...FRASES]

  return (
    <section className="relative overflow-hidden bg-slate-50 pb-16 pt-6" aria-label="Lo que ofrecemos">
      {/* Dos franjas inclinadas que se cruzan y corren en sentidos opuestos */}
      <div className="relative h-36 sm:h-44">
        {/* Franja de atrás: frases en contorno */}
        <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[6deg] sm:rotate-[2.5deg] bg-ganet-ink py-3 shadow-lg sm:py-4">
          <div className="flex w-max animate-marquee items-center [animation-direction:reverse] [animation-duration:70s]" aria-hidden>
            {frases.map((f, i) => (
              <span key={i} className="flex shrink-0 items-center">
                <span className="texto-contorno whitespace-nowrap px-5 font-display text-xl font-extrabold uppercase tracking-tight sm:text-2xl">{f}</span>
                <span className="text-lg text-ganet-lime">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Franja del frente: líneas del catálogo */}
        <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 -rotate-[5deg] sm:-rotate-[3deg] bg-gradient-to-r from-ganet-blue via-ganet-sky to-ganet-cyan py-3 shadow-xl shadow-ganet-blue/30 sm:py-4">
          <div className="flex w-max animate-marquee items-center [animation-duration:55s] hover:[animation-play-state:paused]">
            {lineas.map((c, i) => (
              <Link key={i} to={`/catalogo/${c.id}`} className="group flex shrink-0 items-center">
                <span className="whitespace-nowrap px-6 font-display text-2xl font-extrabold uppercase tracking-tight text-white transition-colors duration-300 group-hover:text-ganet-ink sm:text-4xl">
                  {c.corto}
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white shadow-md transition duration-500 group-hover:rotate-[20deg] sm:h-9 sm:w-9">
                  <img src={isotipo} alt="" className="h-4 w-auto sm:h-5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-slate-200/70 sm:grid-cols-2 ring-1 ring-slate-200/70 lg:grid-cols-4">
          {VENTAJAS.map((v, i) => (
            <Reveal key={v.titulo} retraso={i * 80} className="group flex items-start gap-4 bg-white p-5 transition hover:bg-sky-50/50 sm:p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-ganet-cyan/15 to-ganet-lime/15 text-ganet-blue transition group-hover:from-ganet-cyan group-hover:to-ganet-blue group-hover:text-white">
                <Icono nombre={v.icono} className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-sm font-bold text-ganet-ink sm:text-base">{v.titulo}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-slate-500 sm:text-sm">{v.texto}</span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// Los artículos esenciales que se muestran en el carrusel del inicio.
const ESENCIALES = ['te-01', 'po-01', 'dt-02', 'uv-01', 'st-01', 'po-03']
const INTERVALO = 3500

function Destacados() {
  const items = ESENCIALES.map(productoPorId).filter(Boolean)
  const n = items.length
  const pista = useRef(null)
  const [i, setI] = useState(0)
  const [animar, setAnimar] = useState(true)
  const [paso, setPaso] = useState(0)

  // Ancho de una tarjeta + separación, para desplazar la pista.
  useEffect(() => {
    const medir = () => {
      const el = pista.current?.children[0]
      if (el) setPaso(el.getBoundingClientRect().width + 24)
    }
    medir()
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [])

  // Avanza solo; cada movimiento (automático o manual) reinicia el temporizador.
  useEffect(() => {
    const t = setTimeout(() => setI((x) => x + 1), INTERVALO)
    return () => clearTimeout(t)
  }, [i])

  // Al pasar a la copia, vuelve al original sin animación (el salto es invisible).
  useEffect(() => {
    if (i < n) return
    const t = setTimeout(() => {
      setAnimar(false)
      setI((v) => (v >= n ? v - n : v))
    }, 720)
    return () => clearTimeout(t)
  }, [i, n])

  // Al reiniciar sin animación, se reactiva en el siguiente cuadro.
  useEffect(() => {
    if (animar) return
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnimar(true)))
    return () => cancelAnimationFrame(r)
  }, [animar])

  const siguiente = () => setI((x) => Math.min(x + 1, 2 * n - 1))
  const anterior = () => {
    if (i > 0) return setI(i - 1)
    // Desde la primera: salta a la copia sin animación y retrocede una.
    setAnimar(false)
    setI(n)
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setAnimar(true)
      setI(n - 1)
    }))
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-24">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <Titulo etiqueta="Lo más pedido">Lo más pedido con tu marca</Titulo>
          <Link to="/catalogo" className="group inline-flex items-center gap-2 text-sm font-semibold text-ganet-blue">
            Ver catálogo completo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal retraso={100} className="relative mt-12">
          <div className="overflow-hidden px-1 py-4">
            <div
              ref={pista}
              className={`flex gap-6 ${animar ? 'transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]' : ''}`}
              style={{ transform: `translateX(-${i * paso}px)` }}
            >
              {[...items, ...items].map((p, k) => (
                <div key={`${p.id}-${k}`} className="w-[82%] shrink-0 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)]">
                  <ProductoCard producto={p} className="h-full" />
                </div>
              ))}
            </div>
          </div>

          {[
            { fn: anterior, Icono: ChevronLeft, lado: 'left-0 -translate-x-1/3 xl:-translate-x-1/2', label: 'Anterior' },
            { fn: siguiente, Icono: ChevronRight, lado: 'right-0 translate-x-1/3 xl:translate-x-1/2', label: 'Siguiente' },
          ].map(({ fn, Icono: I, lado, label }) => (
            <button
              key={label}
              onClick={fn}
              aria-label={label}
              className={`absolute top-1/2 z-10 -mt-6 grid h-11 w-11 place-items-center rounded-full bg-white sm:-mt-7 sm:h-14 sm:w-14 text-ganet-ink shadow-xl shadow-slate-900/15 ring-1 ring-slate-200 transition hover:scale-110 hover:bg-ganet-ink hover:text-white ${lado}`}
            >
              <I className="h-6 w-6" />
            </button>
          ))}

          <div className="mt-6 flex justify-center gap-2">
            {items.map((p, k) => (
              <button
                key={p.id}
                onClick={() => setI(k)}
                aria-label={p.nombre}
                className={`h-2 rounded-full transition-all duration-500 ${i % n === k ? 'w-10 bg-gradient-to-r from-ganet-cyan to-ganet-blue' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const TIPOS_DEMO = [
  { tipo: 'camiseta', nombre: 'Camiseta', paleta: 'textil', tecnica: 'Serigrafía' },
  { tipo: 'polo', nombre: 'Polo', paleta: 'textil', tecnica: 'Bordado' },
  { tipo: 'taza', nombre: 'Taza', paleta: 'pop' },
  { tipo: 'gorra', nombre: 'Gorra', paleta: 'textil', tecnica: 'Bordado' },
  { tipo: 'termo', nombre: 'Termo', paleta: 'metal', tecnica: 'Grabado láser' },
  { tipo: 'bolsa', nombre: 'Bolsa', paleta: 'natural' },
]

function PersonalizaEnVivo() {
  const [tipo, setTipo] = useState(TIPOS_DEMO[0])
  const [n, setN] = useState(0)
  const [auto, setAuto] = useState(true)
  const paleta = COLORES[tipo.paleta]
  const color = paleta[n % paleta.length]

  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setN((x) => x + 1), 1600)
    return () => clearInterval(t)
  }, [auto])

  return (
    <section className="relative isolate overflow-hidden bg-ganet-ink py-24 text-white">

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <Titulo etiqueta="Personaliza en vivo" oscuro>
            Míralo con tu marca <span className="text-gradient">antes de pedirlo</span>
          </Titulo>
          <p className="mt-5 max-w-lg text-slate-400">
            Elige el producto, prueba colores y técnicas, sube tu logo y escribe tu eslogan. Lo que ves es lo que nos llega en tu cotización.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {TIPOS_DEMO.map((t) => (
              <button
                key={t.tipo}
                onClick={() => {
                  setTipo(t)
                  setN(0)
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  tipo.tipo === t.tipo ? 'bg-white text-ganet-ink' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                {t.nombre}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {paleta.map((c, i) => (
              <button
                key={c.hex}
                onClick={() => {
                  setAuto(false)
                  setN(i)
                }}
                title={c.nombre}
                className={`h-9 w-9 rounded-full ring-1 ring-white/20 transition hover:scale-110 ${color.hex === c.hex ? 'scale-110 ring-2 ring-ganet-cyan ring-offset-2 ring-offset-ganet-ink' : ''}`}
                style={{ background: c.hex }}
              />
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Color: <span className="font-semibold text-white">{color.nombre}</span>
            {tipo.tecnica && <> · Técnica: <span className="font-semibold text-white">{tipo.tecnica}</span></>}
          </p>

          <Link
            to="/personaliza"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-ganet-blue px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-ganet-ink"
          >
            Abrir el estudio de personalización
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal retraso={150} className="relative mx-auto aspect-square w-full max-w-lg">
          <div className="absolute inset-0 rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur" />
          <div className="absolute inset-6 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_50%_28%,#ffffff_0%,#f1f3f6_55%,#e4e8ee_100%)]" />
          <Mockup key={tipo.tipo} tipo={tipo.tipo} color={color.hex} tecnica={tipo.tecnica} texto="TU MARCA" className="absolute inset-10 animate-fade-up" />
        </Reveal>
      </div>
    </section>
  )
}

function Cifras() {
  const datos = [
    { n: CATEGORIAS.length, label: 'Líneas de productos' },
    { n: PRODUCTOS.length, prefijo: '+', label: 'Artículos en catálogo' },
    { n: 5, label: 'Técnicas de personalización' },
    { n: 100, sufijo: '%', label: 'Personalizable con tu marca' },
  ]
  return (
    <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200 lg:grid-cols-4">
        {datos.map((d) => (
          <div key={d.label} className="bg-white p-6 text-center sm:p-8">
            <p className="font-display text-4xl font-extrabold text-ganet-ink sm:text-5xl">
              <Contador hasta={d.n} prefijo={d.prefijo} sufijo={d.sufijo} />
            </p>
            <p className="mt-2 text-sm text-slate-500">{d.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Paso 1 del documento 2026: presentación formal de la empresa.
const ESPECIALIDADES = [
  { id: 'pop', texto: 'Artículos promocionales (POP) para eventos, ferias y regalos corporativos.' },
  { id: 'textil', texto: 'Bordado y serigrafía en uniformes, polos, gorras y ropa corporativa.' },
  { id: 'stickers', texto: 'Stickers, etiquetas y rotulación en vinil para productos, vehículos y vitrinas.' },
  { id: 'dtf', texto: 'DTF textil a todo color para cualquier tela, sin mínimos altos.' },
  { id: 'uvdtf', texto: 'UV DTF con relieve y brillo para termos, tazas, vidrio, metal y madera.' },
]

function Presentacion() {
  const lineas = ESPECIALIDADES.map((e) => ({ ...e, cat: CATEGORIAS.find((c) => c.id === e.id) })).filter((e) => e.cat)

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2">
      <Reveal className="relative">
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl">
          <img src="./img/hero/equipo.webp" alt="Equipo de Ganet" className="aspect-[4/3.4] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ganet-ink/70 via-transparent" />
        </div>
        <div className="absolute -bottom-8 right-4 w-60 animate-float-lento rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-slate-100 sm:-right-8">
          <p className="font-display text-sm font-bold text-ganet-ink">{EMPRESA.ceo}</p>
          <p className="text-xs text-slate-500">CEO & Founder</p>
          <p className="mt-3 text-sm text-slate-600">RNC {EMPRESA.rnc} · Santo Domingo, República Dominicana</p>
        </div>
      </Reveal>

      <Reveal retraso={120}>
        <Titulo etiqueta="Presentación">
          {EMPRESA.nombre.replace(' S.R.L.', '')} <span className="text-gradient">S.R.L.</span>
        </Titulo>
        <p className="mt-5 leading-relaxed text-slate-600">
          Somos una empresa dominicana especializada en productos personalizados. Ayudamos a empresas,
          instituciones y emprendedores a llevar su marca a cada artículo que entregan, con acabados
          profesionales y tiempos de entrega claros.
        </p>
        <ul className="mt-7 space-y-3">
          {lineas.map(({ id, texto, cat }) => (
            <li key={id}>
              <Link to={`/catalogo/${id}`} className="group flex items-start gap-4 rounded-2xl p-2 transition hover:bg-slate-50">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${cat.color} text-white shadow-md`}>
                  <Icono nombre={cat.icono} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm font-bold text-ganet-ink group-hover:text-ganet-blue">{cat.nombre}</span>
                  <span className="block text-sm text-slate-500">{texto}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/nosotros" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-ganet-ink px-6 py-3.5 font-semibold text-white transition hover:bg-ganet-blue">
          Conoce más sobre Ganet <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  )
}

const PASOS = [
  { icono: ClipboardList, titulo: 'Arma tu lista', texto: 'Explora el catálogo, personaliza y agrega lo que necesitas.' },
  { icono: Send, titulo: 'Envíala por WhatsApp', texto: 'Con un clic nos llega tu pedido detallado, sin formularios largos.' },
  { icono: Truck, titulo: 'Recibe y aprueba', texto: 'Te enviamos precios y tiempos. Aprobada, la llevamos a tu empresa.' },
]

function ComoCotizar() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <Titulo etiqueta="Cómo cotizar" centro>
          Así pides tu cotización
        </Titulo>
      </Reveal>
      <ol className="relative mt-16 grid gap-12 md:grid-cols-3">
        <div className="absolute left-[16%] right-[16%] top-9 hidden h-0.5 bg-gradient-to-r from-ganet-cyan via-ganet-blue to-ganet-lime md:block" />
        {PASOS.map(({ icono: I, titulo, texto }, i) => (
          <Reveal as="li" key={titulo} retraso={i * 150} className="relative text-center">
            <span className="relative mx-auto grid h-[4.5rem] w-[4.5rem] place-items-center rounded-3xl bg-white text-ganet-blue shadow-xl ring-1 ring-slate-200">
              <I className="h-8 w-8" />
              <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-ganet-lime text-sm font-bold text-ganet-ink">{i + 1}</span>
            </span>
            <h3 className="mt-6 font-display text-lg font-semibold text-ganet-ink">{titulo}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm text-slate-500">{texto}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

function LlamadoFinal() {
  const { abrir } = useCotizacion()
  return (
    <section className="px-4 pb-24 sm:px-6">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#E7F3FB] via-[#EAF7FA] to-[#EEF6E6] p-10 text-ganet-ink ring-1 ring-ganet-sky/20 sm:p-16">
        <span className="pointer-events-none absolute -right-10 -top-24 select-none font-display text-[18rem] font-extrabold leading-none text-ganet-sky/10">G</span>
        <div className="relative max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">¿Listo para ponerle tu marca a todo?</h2>
          <p className="mt-4 text-lg text-slate-600">Arma tu lista en el catálogo o escríbenos con lo que necesitas y te enviamos precios y tiempos de entrega.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={abrir} className="inline-flex items-center gap-2 rounded-full bg-ganet-ink px-6 py-3.5 font-semibold text-white transition hover:bg-ganet-night">
              <ClipboardList className="h-4 w-4" /> Ver mi cotización
            </button>
            <button
              onClick={() => abrirWhatsapp(EMPRESA.whatsapp, 'Hola Ganet, quisiera más información.')}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-ganet-ink shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4" /> Escríbenos
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
