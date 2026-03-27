import { motion } from 'framer-motion'
import { Truck, Package, Globe, Maximize, Warehouse, ClipboardCheck } from 'lucide-react'

const services = [
  {
    icon: Truck,
    title: 'Transporte de Maquinaria Pesada',
    desc: 'Traslado seguro de excavadoras, gruas, bulldozers y todo tipo de maquinaria de construccion con vehiculos especializados.',
  },
  {
    icon: Package,
    title: 'Logistica de Proyectos',
    desc: 'Planificacion integral del transporte para grandes obras. Coordinamos cada fase para garantizar plazos de entrega.',
  },
  {
    icon: Globe,
    title: 'Transporte Internacional',
    desc: 'Red de operaciones en toda Europa. Gestion aduanera, documentacion y seguimiento en tiempo real de su carga.',
  },
  {
    icon: Maximize,
    title: 'Carga Sobredimensionada',
    desc: 'Especialistas en cargas especiales y sobredimensionadas. Permisos, escoltas y rutas optimizadas.',
  },
  {
    icon: Warehouse,
    title: 'Almacenamiento y Distribucion',
    desc: 'Instalaciones de almacenaje seguro con capacidad para maquinaria de gran tonelaje y piezas industriales.',
  },
  {
    icon: ClipboardCheck,
    title: 'Consultoria Logistica',
    desc: 'Asesoramiento experto para optimizar su cadena de suministro y reducir costes de transporte.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Services() {
  return (
    <section id="servicios" className="bg-dark-lighter py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white uppercase tracking-wider mb-4">
            Nuestros <span className="text-cat-yellow">Servicios</span>
          </h2>
          <div className="w-16 h-1 bg-cat-yellow mx-auto" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(255, 209, 0, 0.08)' }}
                className="bg-dark-card border-b-4 border-cat-yellow p-8 md:p-10 transition-all duration-300 group"
              >
                <div className="mb-6 inline-flex items-center justify-center w-14 h-14 bg-cat-yellow/10 border border-cat-yellow/20 group-hover:bg-cat-yellow/20 transition-colors duration-300">
                  <Icon size={28} className="text-cat-yellow" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wider mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-gray-light text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
