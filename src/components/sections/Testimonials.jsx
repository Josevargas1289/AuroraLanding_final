import Card from '../ui/Card.jsx'
import SectionHeader from '../ui/SectionHeader.jsx'

const items = [
  { name: 'Coordinación Académica', quote: '“Pasamos de hojas sueltas a un seguimiento claro por periodos y evidencias.”' },
  { name: 'Docente', quote: '“La comunicación con familias quedó centralizada y se ahorra mucho tiempo.”' },
  { name: 'Familia', quote: '“Ahora entiendo mejor los avances y compromisos, todo está más claro.”' }
]

export default function Testimonials() {
  return (
    <section className="container-pad py-14 sm:py-16 relative overflow-hidden">
      {/* Glow de fondo para romper monotonía */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-skola-indigo/20 blur-3xl" />
        <div className="absolute top-10 right-0 h-[22rem] w-[22rem] rounded-full bg-skola-cyan/18 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[18rem] w-[18rem] rounded-full bg-skola-teal/18 blur-3xl" />
      </div>

      <SectionHeader
        eyebrow="Testimonios"
        title="Hecho para el contexto escolar real"
        desc="Experiencia simple, ordenada y con trazabilidad. Sin curva de aprendizaje pesada."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {items.map((t, idx) => (
          <Card key={t.name} className="group relative overflow-hidden">
            {/* Gradiente sutil encima + glow esquina */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-skola-cyan/10 via-transparent to-skola-indigo/10 opacity-80" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-skola-cyan/15 blur-3xl transition group-hover:bg-skola-cyan/25" />

            {/* Comillas decorativas */}
            <div className="absolute right-5 top-4 text-6xl leading-none text-skola-text/10 select-none">
              “
            </div>

            <div className="relative">
              {/* Badge superior con color variable */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-skola-border bg-skola-surface/60 px-3 py-1 text-xs text-skola-muted">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      idx % 3 === 0 ? 'bg-skola-cyan' : idx % 3 === 1 ? 'bg-skola-teal' : 'bg-skola-indigo'
                    }`}
                  />
                  {t.name}
                </div>

                {/* “rating” mini para variar el layout */}
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-skola-cyan/80" />
                  <span className="h-1.5 w-1.5 rounded-full bg-skola-cyan/70" />
                  <span className="h-1.5 w-1.5 rounded-full bg-skola-cyan/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-skola-cyan/40" />
                  <span className="h-1.5 w-1.5 rounded-full bg-skola-cyan/25" />
                </div>
              </div>

              {/* Texto del testimonio */}
              <p className="mt-4 text-base leading-relaxed text-skola-text">
                {t.quote}
              </p>

              {/* Footer con avatar + etiqueta */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Avatar con glow */}
                  <div className="relative">
                    <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-skola-cyan/25 blur-xl opacity-70 group-hover:opacity-100 transition" />
                    <div className="relative h-10 w-10 rounded-2xl border border-skola-border bg-skola-surface/70 flex items-center justify-center">
                      <span className="text-sm font-bold text-skola-text">
                        {t.name?.[0] ?? 'S'}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-skola-muted">
                    Caso real (demo)
                  </div>
                </div>

                {/* Detalle inferior: barra dinámica */}
                <div className="h-1 w-14 rounded-full bg-gradient-to-r from-skola-indigo via-skola-cyan to-skola-teal transition-all duration-300 group-hover:w-24" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
