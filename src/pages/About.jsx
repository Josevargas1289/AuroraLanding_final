import SectionHeader from '../components/ui/SectionHeader.jsx'
import Card from '../components/ui/Card.jsx'

export default function About() {
  return (
    <div className="container-pad py-12 sm:py-16">
      <SectionHeader
        eyebrow="Nosotros"
        title="Tecnología al servicio del aprendizaje"
        desc="Skola nace para simplificar procesos, fortalecer la comunicación y mejorar la trazabilidad académica."
      />
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <Card>
          <div className="text-lg font-bold">Propósito</div>
          <p className="mt-2 text-sm text-skola-muted leading-relaxed">
            Centralizar la gestión escolar con una experiencia clara y consistente.
          </p>
        </Card>
        <Card>
          <div className="text-lg font-bold">Enfoque</div>
          <p className="mt-2 text-sm text-skola-muted leading-relaxed">
            Flujo simple, módulos por roles y datos listos para decisiones institucionales.
          </p>
        </Card>
        <Card>
          <div className="text-lg font-bold">Implementación</div>
          <p className="mt-2 text-sm text-skola-muted leading-relaxed">
            Acompañamiento por fases: configuración, capacitación y puesta en marcha.
          </p>
        </Card>
      </div>
    </div>
  )
}
