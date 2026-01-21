import { useEffect, useMemo, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import Button from "./ui/Button.jsx";

// ✅ Logo
import logo from "../Images/logo.png";

function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconX(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/services", label: "Servicios" },
  { to: "/about", label: "Nosotros" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const nav = useMemo(() => navItems, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const mobileMenu = open
    ? createPortal(
        <div
          className="fixed inset-0 z-[99999] w-screen h-[100dvh] bg-skola-bg text-skola-text"
          role="dialog"
          aria-modal="true"
          aria-label="Menú móvil"
        >
          {/* Glow background (degradado como el hero) */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-skola-indigo/25 blur-3xl" />
            <div className="absolute top-10 right-0 h-[24rem] w-[24rem] rounded-full bg-skola-cyan/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-[20rem] w-[20rem] rounded-full bg-skola-teal/20 blur-3xl" />
          </div>

          {/* Top bar */}
          <div className="h-16 border-b border-skola-border bg-skola-bg/80 backdrop-blur">
            <div className="container-pad flex h-16 items-center justify-between">
              <div className="flex items-center gap-3">
                {/* ✅ EXACTAMENTE igual al header (sin rounded ni cuadrado) */}
                <img src={logo} alt="Logo" className="h-11 w-11 p-1 object-cover" />

                <div className="leading-tight">
                  <div className="font-bold tracking-tight">Skola</div>
                  <div className="text-xs text-skola-muted -mt-0.5">Menú</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-skola-border bg-skola-surface/60 text-skola-text hover:bg-skola-surface transition focus:outline-none focus:ring-2 focus:ring-skola-cyan/60"
                aria-label="Cerrar menú"
              >
                <IconX className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="container-pad py-6 overflow-y-auto h-[calc(100dvh-4rem)] overscroll-contain">
            <div className="grid gap-2">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-4 text-base font-semibold transition ${
                      isActive
                        ? "bg-skola-surface/70 text-skola-text"
                        : "text-skola-text/80 hover:bg-skola-surface/60 hover:text-skola-text"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3">
              <Button as={Link} to="/contact" variant="primary" className="w-full">
                Contáctanos
              </Button>

              <Button as="a" href="#cta" variant="outline" className="w-full">
                Empezar
              </Button>
            </div>

            <p className="mt-6 text-xs text-skola-muted">
              Tip: presiona ESC para cerrar.
            </p>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <header className="sticky top-0 z-[9999] border-b border-skola-border bg-skola-bg/80 backdrop-blur">
        <div className="container-pad flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-11 w-11 p-1 object-cover" />

            <div className="leading-tight">
              <div className="font-bold tracking-tight">Skola</div>
              <div className="text-xs text-skola-muted -mt-0.5">
                Plataforma académica
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm transition ${
                    isActive
                      ? "text-skola-text"
                      : "text-skola-text/70 hover:text-skola-text"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button as={Link} to="/contact" variant="outline">
              Solicitar demo
            </Button>
            <Button as={Link} to="/contact" variant="primary">
              Empezar
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              as={Link}
              to="/contact"
              variant="outline"
              className="px-3 py-2"
              aria-label="Contáctanos"
            >
              Demo
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-skola-border bg-skola-surface/60 text-skola-text hover:bg-skola-surface transition focus:outline-none focus:ring-2 focus:ring-skola-cyan/60"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <IconX className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Portal */}
      <div id="mobile-menu">{mobileMenu}</div>
    </>
  );
}
