import Button from '../ui/Button.jsx'
import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section id="cta" className="container-pad py-14 sm:py-16">
      <div className="glass rounded-2xl p-8 sm:p-10 relative overflow-hidden">
        <div className="max-w-2xl">
          <div className="badge">Listo para empezar</div>
          <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight">Implementa Skola en tu institución</h3>
          <p className="mt-3 text-skola-muted leading-relaxed">
            Te ayudamos a configurar roles, periodos y estructura académica. Acompañamiento por fases.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button as={Link} to="/contact" variant="primary">Contáctanos</Button>
            <Button as={Link} to="/services" variant="outline">Ver módulos</Button>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-skola-cyan/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-skola-indigo/15 blur-3xl" />
      </div>
    </section>
  )
}
