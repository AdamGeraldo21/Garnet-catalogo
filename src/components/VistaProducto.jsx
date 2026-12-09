import Icono from './Icono'
import Mockup from './Mockup'

// Portada del producto: maqueta personalizable, foto o un arte con los colores de la categoría.
// Colores muy claros no se notarían como fondo: en ese caso se usa el celeste de la marca.
function tonoDeFondo(hex) {
  const h = (hex || '').replace('#', '')
  if (h.length !== 6) return '#4AB4E6'
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b > 225 ? '#4AB4E6' : `#${h}`
}

export default function VistaProducto({ producto, categoria, color, modo, className = '', personalizacion = {}, fondoColor = false }) {
  const usarMockup = modo ? modo === 'mockup' : Boolean(producto.mockup)

  if (usarMockup && producto.mockup) {
    const tono = tonoDeFondo(color)
    return (
      <div
        className={`relative grid h-full w-full place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_28%,#ffffff_0%,#f1f3f6_55%,#e4e8ee_100%)] transition-[background] duration-500 ${className}`}
        style={fondoColor ? { background: `radial-gradient(ellipse at 50% 35%, #ffffff 0%, ${tono}26 55%, ${tono}59 100%)` } : undefined}
      >
        {fondoColor && (
          <>
            <div className="absolute inset-0 bg-dots opacity-40 mix-blend-overlay" />
            <div className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-colors duration-500" style={{ background: `${tono}40` }} />
          </>
        )}
        <Mockup tipo={producto.mockup} color={color} {...personalizacion} className="relative h-[86%] w-[86%] transition duration-500 group-hover:-translate-y-1 group-hover:scale-105" />
      </div>
    )
  }

  if (producto.imagen) {
    return (
      <div className={`h-full w-full overflow-hidden bg-slate-100 ${className}`}>
        <img src={producto.imagen} alt={producto.nombre} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
      </div>
    )
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${categoria.color} ${className}`}>
      <div className="absolute inset-0 bg-dots opacity-60" />
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white/20 text-white shadow-xl ring-1 ring-white/40 backdrop-blur-sm transition duration-500 group-hover:scale-110">
          <Icono nombre={producto.icono} className="h-10 w-10" strokeWidth={1.5} />
        </span>
      </div>
    </div>
  )
}
