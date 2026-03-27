import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

const contactInfo = [
  { icon: MapPin, label: 'Direccion', value: 'Calle Industrial 42, 28001 Madrid, Espana' },
  { icon: Phone, label: 'Telefono', value: '+34 912 345 678' },
  { icon: Mail, label: 'Email', value: 'info@zdkspedicion.com' },
  { icon: Clock, label: 'Horario', value: 'Lun - Vie: 8:00 - 18:00' },
]

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', mensaje: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.nombre.trim() || form.nombre.trim().length < 2) errs.nombre = 'Nombre requerido (min. 2 caracteres)'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Email valido requerido'
    if (form.telefono && !/^[\d\s\-+()]{6,}$/.test(form.telefono)) errs.telefono = 'Telefono no valido'
    if (!form.mensaje.trim() || form.mensaje.trim().length < 10) errs.mensaje = 'Mensaje requerido (min. 10 caracteres)'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSubmitted(true)
    }
  }

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined })
    }
  }

  const inputClass = (field) =>
    `w-full bg-dark-card border ${
      errors[field] ? 'border-red-500' : 'border-gray-light/20'
    } text-white font-body px-4 py-3 focus:outline-none focus:border-cat-yellow focus:ring-2 focus:ring-cat-yellow/30 transition-all duration-300 placeholder:text-gray-light/40`

  return (
    <section id="contacto" className="bg-dark py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white uppercase tracking-wider mb-4">
            Contacte <span className="text-cat-yellow">Con Nosotros</span>
          </h2>
          <div className="w-16 h-1 bg-cat-yellow mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-gray-light text-base md:text-lg leading-relaxed mb-10">
              Estamos preparados para ayudarle con su proximo proyecto de transporte.
              Contactenos para obtener un presupuesto personalizado sin compromiso.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-cat-yellow/10 border border-cat-yellow/20 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-cat-yellow" />
                    </div>
                    <div>
                      <div className="font-heading text-white text-sm uppercase tracking-wider mb-1">
                        {item.label}
                      </div>
                      <div className="font-body text-gray-light text-sm">
                        {item.value}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-dark-card border border-cat-yellow/20 p-12 text-center h-full flex flex-col items-center justify-center"
              >
                <CheckCircle size={56} className="text-cat-yellow mb-6" />
                <h3 className="font-heading font-bold text-2xl text-white uppercase tracking-wider mb-3">
                  Mensaje Enviado
                </h3>
                <p className="font-body text-gray-light">
                  Gracias por contactarnos. Le responderemos lo antes posible.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    placeholder="Nombre completo *"
                    value={form.nombre}
                    onChange={handleChange('nombre')}
                    className={inputClass('nombre')}
                  />
                  {errors.nombre && <p className="text-red-400 text-xs mt-1 font-body">{errors.nombre}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <input
                      type="email"
                      placeholder="Email *"
                      value={form.email}
                      onChange={handleChange('email')}
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1 font-body">{errors.email}</p>}
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Telefono"
                      value={form.telefono}
                      onChange={handleChange('telefono')}
                      className={inputClass('telefono')}
                    />
                    {errors.telefono && <p className="text-red-400 text-xs mt-1 font-body">{errors.telefono}</p>}
                  </div>
                </div>

                <div>
                  <textarea
                    placeholder="Su mensaje *"
                    rows={6}
                    value={form.mensaje}
                    onChange={handleChange('mensaje')}
                    className={`${inputClass('mensaje')} resize-none`}
                  />
                  {errors.mensaje && <p className="text-red-400 text-xs mt-1 font-body">{errors.mensaje}</p>}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(255, 209, 0, 0.25)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-cat-yellow text-dark font-heading font-bold text-lg uppercase tracking-wider py-4 hover:bg-cat-yellow-light transition-colors duration-300 flex items-center justify-center gap-3"
                >
                  <Send size={20} />
                  Enviar Mensaje
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
