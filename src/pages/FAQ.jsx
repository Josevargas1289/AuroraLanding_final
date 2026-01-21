import SectionHeader from '../components/ui/SectionHeader.jsx'
import Card from '../components/ui/Card.jsx'
import { faqs } from '../data/content.js'

export default function FAQ() {
  return (
    <div className="container-pad py-12 sm:py-16">
      <SectionHeader
        eyebrow="FAQ"
        title="Resolvemos lo esencial"
        desc="Si quieres, ajustamos estas respuestas a tu institución y a tu SIE/PEI."
      />
      <div className="mt-8 grid gap-4">
        {faqs.map((f) => (
          <Card key={f.q}>
            <div className="text-base font-semibold">{f.q}</div>
            <p className="mt-2 text-sm text-skola-muted leading-relaxed">{f.a}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
