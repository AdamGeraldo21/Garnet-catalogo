import { useState } from 'react'
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { PageHeader, Reveal } from '../components/Animados'
import Selector from '../components/Selector'
import { CATEGORIAS, EMPRESA } from '../data/catalogo'
import { abrirWhatsapp } from '../context/Cotizacion'

const GRUPOS = [
  { titulo: 'Productos', opciones: CATEGORIAS.map((c) => ({ valor: c.nombre, label: c.nombre, icono: c.icono })) },
  { titulo: 'Otro', opciones: [{ valor: 'Otro', label: 'Otro tema', icono: 'MessageCircle', detalle: 'Cuéntanos en el mensaje' }] },
]

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', empresa: '', telefono: '', interes: GRUPOS[0].opciones[0].valor, mensaje: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const mensaje = () =>
    [
      'Hola Ganet, les escribo desde la página web.',
      '',
      `*Nombre:* ${form.nombre}`,
      form.empresa ? `*Empresa:* ${form.empresa}` : null,
      form.telefono ? `*Teléfono:* ${form.telefono}` : null,
      `*Interés:* ${form.interes}`,
      '',
      form.mensaje,
    ]
      .filter((l) => l !== null)
      .join('\n')
      .trim()

  const enviarWhatsapp = (e) => {
    e.preventDefault()
    abrirWhatsapp(EMPRESA.whatsapp, mensaje())
  }

  const datos = [
    { icono: Phone, label: 'Teléfonos', valor: EMPRESA.telefonos.join('  ·  '), href: `tel:+${EMPRESA.whatsapp}` },
    { icono: MessageCircle, label: 'WhatsApp', valor: EMPRESA.telefonos[0], href: `https://wa.me/${EMPRESA.whatsapp}` },
    { icono: Mail, label: 'Correo', valor: EMPRESA.email, href: `mailto:${EMPRESA.email}` },
    { icono: MapPin, label: 'Dirección', valor: EMPRESA.direccion },
  ]

  const campo = 'w-full rounded-xl border-0 bg-slate-50 px-4 py-3 text-sm ring-1 ring-slate-200 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-ganet-sky'

  return (
    <>
      <PageHeader
        etiqueta="Contacto"
        titulo={<>Hablemos de <span className="text-gradient">tu empresa</span></>}
        subtitulo="Cuéntanos qué necesitas y te respondemos con una propuesta a la medida."
        imagen="./img/hero/flatlay-azul.webp"
      />

      <section className="relative z-10 mx-auto -mt-10 grid max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="relative z-20">
          <form onSubmit={enviarWhatsapp} className="relative rounded-[2rem] bg-white p-6 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-ganet-ink">Escríbenos</h2>
            <p className="mt-1 text-sm text-slate-500">Al enviar se abre WhatsApp con tu mensaje listo.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <input required value={form.nombre} onChange={set('nombre')} placeholder="Nombre *" className={campo} />
              <input value={form.empresa} onChange={set('empresa')} placeholder="Empresa" className={campo} />
              <input value={form.telefono} onChange={set('telefono')} placeholder="Teléfono" type="tel" className={campo} />
              <Selector valor={form.interes} onChange={(v) => setForm({ ...form, interes: v })} grupos={GRUPOS} etiqueta="¿Qué te interesa?" />
              <textarea required value={form.mensaje} onChange={set('mensaje')} rows={5} placeholder="¿En qué te podemos ayudar? *" className={`${campo} resize-none sm:col-span-2`} />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#25D366]/25 transition hover:brightness-105">
                <Send className="h-4 w-4" /> Enviar por WhatsApp
              </button>
            </div>
          </form>
        </Reveal>

        <div className="space-y-4">
          {datos.map(({ icono: I, label, valor, href }, i) => (
            <Reveal key={label} retraso={i * 80}>
              <div className="group flex items-center gap-4 rounded-2xl bg-white p-5 text-ganet-ink shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-ganet-cyan to-ganet-blue text-white transition group-hover:rotate-6">
                  <I className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="break-words font-medium hover:text-ganet-blue">{valor}</a>
                  ) : (
                    <p className="font-medium">{valor}</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-ganet-ink shadow-2xl shadow-ganet-ink/30 ring-1 ring-ganet-ink/20">
          {/* Mapa en modo oscuro: se invierte y se gira el tono hacia los azules de la marca */}
          <iframe
            title="Ubicación de Ganet"
            src={`https://maps.google.com/maps?q=${encodeURIComponent('Residencial Tierra Llana, Alameda, Santo Domingo Oeste, República Dominicana')}&z=15&output=embed`}
            className="h-[28rem] w-full [filter:invert(92%)_hue-rotate(180deg)_saturate(1.4)_brightness(0.95)]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ganet-ink/85 via-ganet-ink/20 to-transparent mix-blend-multiply" />

          {/* Pin con pulso en el centro */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
            <span className="absolute left-1/2 top-full h-10 w-10 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-ganet-lime/60" />
            <span className="relative grid h-12 w-12 place-items-center rounded-full rounded-br-none bg-ganet-lime text-ganet-ink shadow-xl [transform:rotate(45deg)]">
              <MapPin className="h-5 w-5 [transform:rotate(-45deg)]" />
            </span>
          </div>

          {/* Tarjeta con la dirección */}
          <div className="absolute bottom-5 left-5 right-5 max-w-sm rounded-2xl bg-white/10 p-5 text-white shadow-xl ring-1 ring-white/20 backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-auto">
            <p className="text-xs font-medium uppercase tracking-widest text-ganet-lime">Visítanos</p>
            <p className="mt-2 font-display text-lg font-bold leading-snug">{EMPRESA.direccion}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(EMPRESA.direccion)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ganet-ink transition hover:bg-ganet-lime"
            >
              <MapPin className="h-4 w-4" /> Cómo llegar
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
