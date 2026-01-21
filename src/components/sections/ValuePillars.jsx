import Card from '../ui/Card.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'
import { pillars } from '../../data/content.js'

export default function ValuePillars() {
  return (
    <section className="container-pad py-14 sm:py-16">
      <SectionHeader
        eyebrow="Pilares"
        title="Una base sólida para tu gestión institucional"
        desc="Diseño limpio, flujo claro y una experiencia consistente en todos los roles."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p) => (
          <Card key={p.title} className="relative overflow-hidden">
            <div className="flex items-start gap-4">
              {/* Imagen del pilar + glow cyan */}
              {p.image ? (
                <div className="relative shrink-0">
                  {/* Glow fuerte cyan */}
                  <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-skola-cyan/35 blur-xl" />

                  {/* Caja de la imagen */}
                  <div className="relative h-12 w-12 rounded-2xl border border-skola-border bg-skola-surface/70 p-2 flex items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
              ) : null}

              {/* Texto */}
              <div className="min-w-0">
                <div className="text-lg font-bold">{p.title}</div>
                <p className="mt-2 text-sm text-skola-muted leading-relaxed">{p.desc}</p>
                <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-skola-indigo via-skola-cyan to-skola-teal" />
              </div>
            </div>

            {/* Glow sutil del card (opcional, queda bonito) */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-skola-cyan/10 blur-2xl" />
          </Card>
        ))}
      </div>
    </section>
  )
}
