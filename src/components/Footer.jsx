import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-skola-border bg-skola-bg">
      <div className="container-pad py-10">
        <div className="flex flex-col md:flex-row gap-8 md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="font-bold text-lg">Skola</div>
            <p className="mt-2 text-sm text-skola-muted">
              Plataforma para gestión académica, seguimiento y comunicación escolar.
            </p>
          </div>

          {/* ✅ 2 columnas (sin Legal) */}
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <div className="text-skola-muted">Producto</div>
              <Link className="link block" to="/services">Servicios</Link>
              <Link className="link block" to="/faq">FAQ</Link>
            </div>

            <div className="space-y-2">
              <div className="text-skola-muted">Compañía</div>
              <Link className="link block" to="/about">Nosotros</Link>
              <Link className="link block" to="/contact">Contacto</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-skola-muted">
          <div>© {year} Skola. Todos los derechos reservados.</div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-skola-teal" />
            <span className="inline-flex h-2 w-2 rounded-full bg-skola-cyan" />
            <span className="inline-flex h-2 w-2 rounded-full bg-skola-indigo" />
          </div>
        </div>
      </div>
    </footer>
  )
}
