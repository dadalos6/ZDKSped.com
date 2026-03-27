import { Phone, Mail, MapPin } from 'lucide-react'

const quickLinks = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-cat-yellow/10">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Logo + tagline */}
          <div>
            <img
              src="/logo.png"
              alt="ZDK Spedicion"
              className="h-10 mb-4 filter invert brightness-200"
            />
            <p className="font-body text-gray-light/60 text-sm leading-relaxed">
              Soluciones de transporte y logistica de maquinaria pesada para la industria de la construccion.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-sm mb-4">
              Enlaces
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-gray-light/60 text-sm hover:text-cat-yellow transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-sm mb-4">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-light/60 text-sm font-body">
                <MapPin size={14} className="text-cat-yellow shrink-0" />
                Calle Industrial 42, Madrid
              </li>
              <li className="flex items-center gap-2 text-gray-light/60 text-sm font-body">
                <Phone size={14} className="text-cat-yellow shrink-0" />
                +34 912 345 678
              </li>
              <li className="flex items-center gap-2 text-gray-light/60 text-sm font-body">
                <Mail size={14} className="text-cat-yellow shrink-0" />
                info@zdkspedicion.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-body text-gray-light/40 text-xs">
            &copy; 2026 ZDK Spedicion S.L. Todos los derechos reservados.
          </p>
          <p className="font-body text-gray-light/30 text-xs">
            Transporte y Logistica de Maquinaria Pesada
          </p>
        </div>
      </div>
    </footer>
  )
}
