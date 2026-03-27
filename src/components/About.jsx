import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const highlights = [
  'Flota propia de vehiculos especializados',
  'Cobertura nacional e internacional',
  'Equipo con mas de 15 anos de experiencia',
  'Cumplimiento normativo y seguridad garantizada',
]

const stats = [
  { value: '15+', label: 'Anos de Experiencia' },
  { value: '500+', label: 'Proyectos Completados' },
  { value: '50+', label: 'Vehiculos en Flota' },
  { value: '12+', label: 'Paises Alcanzados' },
]

export default function About() {
  return (
    <section id="nosotros" className="bg-dark py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white uppercase tracking-wider mb-4">
            Quienes <span className="text-cat-yellow">Somos</span>
          </h2>
          <div className="w-16 h-1 bg-cat-yellow mb-8" />
          <p className="font-body text-gray-light text-base md:text-lg leading-relaxed mb-8">
            ZDK Spedicion S.L. es una empresa lider en transporte y logistica de maquinaria
            pesada para el sector de la construccion. Con sede en Espana y operaciones en
            toda Europa, ofrecemos soluciones integrales que combinan experiencia, tecnologia
            y un compromiso absoluto con la seguridad.
          </p>
          <ul className="space-y-4">
            {highlights.map((item) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 text-gray-light"
              >
                <CheckCircle size={20} className="text-cat-yellow shrink-0" />
                <span className="font-body">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right column - stat cards */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-2 gap-4 md:gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              whileHover={{ scale: 1.03, borderColor: 'rgba(255, 209, 0, 0.5)' }}
              className="bg-dark-card border border-cat-yellow/10 p-6 md:p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-cat-yellow/5"
            >
              <div className="font-heading font-bold text-3xl md:text-4xl text-cat-yellow mb-2">
                {stat.value}
              </div>
              <div className="font-body text-gray-light text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
