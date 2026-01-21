import Card from '../ui/Card.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import { features } from '../../data/content.js'

export default function ServicesPreview() {
  return (
    <section className="container-pad py-14 sm:py-16">
      <SectionHeader
        eyebrow="Servicios"
        title="Todo en un solo lugar"
        desc="Módulos pensados para el día a día escolar: asistencia, evaluación, reportes y comunicación."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {features.map((f) => (
          <Card key={f.title} className="group relative overflow-hidden">
            {/* Glows "impactantes" */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-skola-cyan/25 blur-3xl transition group-hover:bg-skola-cyan/35" />
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-skola-indigo/20 blur-3xl transition group-hover:bg-skola-indigo/30" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-skola-teal/5 via-transparent to-skola-cyan/5 opacity-80" />

            <div className="relative flex items-start gap-4">
              {/* Imagen con vida (glow + borde + leve rotación en hover) */}
              {f.image ? (
                <div className="relative shrink-0">
                  {/* glow fuerte detrás */}
                  <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-skola-cyan/40 blur-2xl opacity-80 transition group-hover:opacity-100" />

                  {/* marco */}
                  <div className="relative h-14 w-14 rounded-2xl border border-skola-border bg-skola-surface/60 p-2 flex items-center justify-center shadow-soft transition duration-300 group-hover:-translate-y-0.5 group-hover:rotate-1">
                    <img
                      src={f.image}
                      alt={f.title}
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-1 h-14 w-14 rounded-2xl bg-skola-surface border border-skola-border flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-skola-cyan" />
                </div>
              )}

              {/* Texto */}
              <div className="min-w-0 flex-1">
                <div className="text-lg font-bold tracking-tight">{f.title}</div>
                <p className="mt-2 text-sm text-skola-muted leading-relaxed">{f.desc}</p>

                {/* barra de energía */}
                <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-skola-indigo via-skola-cyan to-skola-teal transition-all duration-300 group-hover:w-28" />
              </div>

              {/* detalle superior derecho */}
              <div className="hidden sm:flex shrink-0">
                <div className="relative h-10 w-10 rounded-2xl border border-skola-border bg-skola-surface/60 flex items-center justify-center overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-skola-cyan/25 to-skola-indigo/10 opacity-80" />
                  <span className="relative h-2 w-2 rounded-full bg-skola-cyan" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
