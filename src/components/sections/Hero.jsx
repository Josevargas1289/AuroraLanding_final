import Button from '../ui/Button.jsx'
import { Link } from 'react-router-dom'
import { brand } from '../../data/content.js'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-pad py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="badge">
              <span className="inline-block h-2 w-2 rounded-full bg-skola-cyan" />
              Gestión académica • comunicación • seguimiento
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              {brand.name} <span className="text-skola-cyan">simplifica</span> la gestión escolar
            </h1>

            <p className="mt-5 text-base sm:text-lg text-skola-muted leading-relaxed max-w-2xl">
              {brand.tagline}. Centraliza procesos, mejora la trazabilidad y toma decisiones con datos.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button as={Link} to="/contact" variant="primary">{brand.ctaPrimary}</Button>
              <Button as={Link} to="/services" variant="outline">{brand.ctaSecondary}</Button>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div className="glass rounded-2xl p-4">
                <div className="text-skola-text font-semibold">+30%</div>
                <div className="text-skola-muted mt-1">ahorro en tareas</div>
              </div>
              <div className="glass rounded-2xl p-4">
                <div className="text-skola-text font-semibold">Reportes</div>
                <div className="text-skola-muted mt-1">por periodo</div>
              </div>
              <div className="glass rounded-2xl p-4">
                <div className="text-skola-text font-semibold">Roles</div>
                <div className="text-skola-muted mt-1">docente / familia</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  {/* <div className="text-sm text-skola-muted">Vista previa</div> */}
                  <div className="font-semibold">Panel académico</div>
                </div>
                <div className="flex gap-2">
                  <span className="h-2 w-2 rounded-full bg-skola-red" />
                  <span className="h-2 w-2 rounded-full bg-skola-yellow" />
                  <span className="h-2 w-2 rounded-full bg-skola-teal" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-skola-border bg-skola-surface/60 p-4">
                  <div className="text-xs text-skola-muted">Asistencia</div>
                  <div className="mt-2 h-2 rounded-full bg-skola-border">
                    <div className="h-2 w-2/3 rounded-full bg-skola-cyan" />
                  </div>
                </div>
                <div className="rounded-2xl border border-skola-border bg-skola-surface/60 p-4">
                  <div className="text-xs text-skola-muted">Evaluación</div>
                  <div className="mt-2 h-2 rounded-full bg-skola-border">
                    <div className="h-2 w-3/5 rounded-full bg-skola-indigo" />
                  </div>
                </div>
                <div className="rounded-2xl border border-skola-border bg-skola-surface/60 p-4">
                  <div className="text-xs text-skola-muted">Comunicaciones</div>
                  <div className="mt-2 h-2 rounded-full bg-skola-border">
                    <div className="h-2 w-4/5 rounded-full bg-skola-teal" />
                  </div>
                </div>
              </div>

              <div className="mt-6 text-xs text-skola-muted">
                {/* * Mock visual (sin imágenes) — enfocado en colores y estilo. */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-skola-indigo/25 blur-3xl" />
        <div className="absolute top-10 right-0 h-[24rem] w-[24rem] rounded-full bg-skola-cyan/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[20rem] w-[20rem] rounded-full bg-skola-teal/20 blur-3xl" />
      </div>
    </section>
  )
}
