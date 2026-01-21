import SectionHeader from '../components/ui/SectionHeader.jsx'
import Card from '../components/ui/Card.jsx'
import { features } from '../data/content.js'
import Button from '../components/ui/Button.jsx'
import { Link } from 'react-router-dom'

function FeaturePosterCard({ f, idx }) {
  // 3 variantes de color para alternar como en tu ejemplo
  const themes = [
    {
      header: 'from-skola-cyan/95 to-skola-indigo/90',
      ring: 'bg-skola-cyan/35',
      dot: 'bg-skola-cyan'
    },
    {
      header: 'from-skola-teal/95 to-skola-cyan/85',
      ring: 'bg-skola-teal/35',
      dot: 'bg-skola-teal'
    },
    {
      header: 'from-skola-indigo/95 to-skola-teal/80',
      ring: 'bg-skola-indigo/35',
      dot: 'bg-skola-indigo'
    }
  ]
  const t = themes[idx % themes.length]

  return (
    <Card className="group relative overflow-hidden p-0">
      {/* Header “poster” */}
      <div className={`relative h-28 sm:h-32 bg-gradient-to-r ${t.header}`}>
        {/* Confeti / ornamento (sin imágenes) */}
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute left-6 top-5 h-2 w-2 rounded-full bg-white/70" />
          <div className="absolute left-12 top-10 h-1.5 w-1.5 rounded-full bg-white/70" />
          <div className="absolute right-10 top-6 h-2 w-2 rounded-full bg-white/70" />
          <div className="absolute right-16 top-12 h-1.5 w-1.5 rounded-full bg-white/70" />
          <div className="absolute left-1/2 top-4 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/70" />
          <div className="absolute left-1/2 top-14 h-2 w-2 -translate-x-1/2 rounded-full bg-white/70" />
        </div>

        {/* Glow suave */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-10 -bottom-10 h-44 w-44 rounded-full bg-black/10 blur-3xl" />

        {/* Medallón central (icono) */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2">
          <div className={`relative h-14 w-14 sm:h-16 sm:w-16 rounded-full ${t.ring} blur-xl opacity-70`} />
          <div className="relative -mt-14 sm:-mt-16 h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-skola-bg/85 border border-white/15 backdrop-blur flex items-center justify-center shadow-soft">
            {f.image ? (
              <img
                src={f.image}
                alt={f.title}
                className="h-8 w-8 sm:h-9 sm:w-9 object-contain transition duration-300 group-hover:scale-110"
                loading="lazy"
              />
            ) : (
              <span className={`h-2.5 w-2.5 rounded-full ${t.dot}`} />
            )}
          </div>
        </div>

        {/* Mini etiqueta arriba a la derecha */}
        <div className="absolute right-4 top-4 rounded-full bg-black/20 border border-white/15 px-3 py-1 text-[11px] text-white/90 backdrop-blur">
          Módulo {String(idx + 1).padStart(2, '0')}
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <div className="text-lg sm:text-xl font-extrabold tracking-tight">
          {f.title}
        </div>
        <p className="mt-2 text-sm text-skola-muted leading-relaxed">
          {f.desc}
        </p>

        {/* Chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="badge">
            <span className="h-2 w-2 rounded-full bg-skola-teal" />
            Configurable
          </span>
          <span className="badge">
            <span className="h-2 w-2 rounded-full bg-skola-indigo" />
            Reportable
          </span>
          <span className="badge">
            <span className="h-2 w-2 rounded-full bg-skola-cyan" />
            Por roles
          </span>
        </div>

        {/* Footer tipo botón/acción (como “Share/Skip” pero versión Skola) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button as={Link} to="/contact" variant="primary" className="w-full">
            Solicitar demo
          </Button>
          <Button as={Link} to="/services" variant="outline" className="w-full">
            Ver módulo
          </Button>
        </div>
      </div>
    </Card>
  )
}

export default function Services() {
  return (
    <div className="container-pad py-12 sm:py-16">
      <SectionHeader
        eyebrow="Servicios"
        title="Módulos diseñados para tu operación escolar"
        desc="Configura por roles, grados, periodos y necesidades institucionales."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {features.map((f, idx) => (
          <FeaturePosterCard key={f.title} f={f} idx={idx} />
        ))}
      </div>

      <div className="mt-10">
        <Button as={Link} to="/contact" variant="primary">
          Contáctanos
        </Button>
      </div>
    </div>
  )
}
