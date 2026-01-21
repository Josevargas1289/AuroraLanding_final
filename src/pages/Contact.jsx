import SectionHeader from '../components/ui/SectionHeader.jsx'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import Textarea from '../components/ui/Textarea.jsx'
import Button from '../components/ui/Button.jsx'

export default function Contact() {
  return (
    <div className="container-pad py-12 sm:py-16">
      <SectionHeader
        eyebrow="Contacto"
        title="Contáctanos"
        desc="Déjanos tus datos y te contactamos. (Formulario visual — sin backend por defecto)"
      />
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Card>
            <form className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs text-skola-muted">Nombre</label>
                  <Input placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="text-xs text-skola-muted">Institución</label>
                  <Input placeholder="Nombre de la institución" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs text-skola-muted">Correo</label>
                  <Input type="email" placeholder="correo@institucion.edu" />
                </div>
                <div>
                  <label className="text-xs text-skola-muted">Teléfono</label>
                  <Input placeholder="+57 ..." />
                </div>
              </div>
              <div>
                <label className="text-xs text-skola-muted">Mensaje</label>
                <Textarea placeholder="Cuéntanos qué necesitas (evaluación, asistencia, reportes, comunicación…)" />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <Button type="button" variant="primary">Enviar solicitud</Button>
                {/* <p className="text-xs text-skola-muted">* Para enviar de verdad, conecta EmailJS o un endpoint.</p> */}
              </div>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <Card>
            <div className="text-lg font-bold">Contacto directo</div>
            <p className="mt-2 text-sm text-skola-muted leading-relaxed">
              Podemos coordinar una llamada y una demo guiada para docentes y directivos.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between border-b border-skola-border pb-2">
                <span className="text-skola-muted">Correo</span>
                <span>soporte@skolaeducativo.com</span>
              </div>
              <div className="flex items-center justify-between border-b border-skola-border pb-2">
                <span className="text-skola-muted">WhatsApp</span>
                <span>3157706045</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-skola-muted">Ciudad</span>
                <span>Cali, Colombia</span>
              </div>
            </div>
          </Card>

          {/* <Card>
            <div className="text-lg font-bold">¿Qué incluye la demo?</div>
            <ul className="mt-3 text-sm text-skola-muted space-y-2 list-disc pl-5">
              <li>Configuración de roles y periodos</li>
              <li>Recorrido por módulos clave</li>
              <li>Ejemplos de reportes</li>
              <li>Ruta de implementación</li>
            </ul>
          </Card> */}
        </div>
      </div>
    </div>
  )
}
