import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 w-full h-[130%] -top-[15%]"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: 'url(/construction-stock-image-scaled.jpg)' }}
        />
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/50 to-dark" />

      {/* Yellow accent line at top */}
      <div className="absolute top-0 left-0 w-full h-1 bg-cat-yellow" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="/logo.png"
            alt="ZDK Spedicion"
            className="h-16 md:h-24 lg:h-28 mx-auto mb-6 filter invert brightness-200"
          />
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="w-24 h-1 bg-cat-yellow mx-auto mb-6"
        />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-white uppercase tracking-wider leading-tight mb-6"
        >
          Transporte y Logistica
          <br />
          <span className="text-cat-yellow">de Maquinaria Pesada</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-body text-gray-light text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Soluciones especializadas de transporte para la industria de la construccion.
          Fiabilidad, seguridad y experiencia en cada proyecto.
        </motion.p>

        <motion.a
          href="#contacto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255, 209, 0, 0.35)' }}
          whileTap={{ scale: 0.98 }}
          className="inline-block bg-cat-yellow text-dark font-heading font-bold text-lg uppercase tracking-wider px-10 py-4 transition-colors duration-300 hover:bg-cat-yellow-light"
        >
          Solicitar Presupuesto
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cat-yellow"
      >
        <ChevronDown size={32} className="animate-bounce" />
      </motion.div>
    </section>
  )
}
