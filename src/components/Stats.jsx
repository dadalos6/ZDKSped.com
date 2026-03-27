import { motion } from 'framer-motion'
import AnimatedCounter from './AnimatedCounter'

const stats = [
  { target: 500, suffix: '+', label: 'Proyectos Realizados' },
  { target: 15, suffix: '+', label: 'Anos de Experiencia' },
  { target: 50, suffix: '+', label: 'Vehiculos Especializados' },
  { target: 12, suffix: '+', label: 'Paises de Operacion' },
]

export default function Stats() {
  return (
    <section
      className="relative py-20 md:py-28 bg-fixed bg-cover bg-center"
      style={{ backgroundImage: 'url(/construction-stock-image-scaled.jpg)' }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-dark/85" />

      {/* Yellow accent lines */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-cat-yellow/30" />
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cat-yellow/30" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center"
            >
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              <div className="font-body text-gray-light text-xs md:text-sm uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
