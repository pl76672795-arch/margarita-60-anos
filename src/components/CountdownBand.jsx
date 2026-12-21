import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PARTY_CONFIG } from '../config/partyConfig'

function calcRemaining(targetMs) {
  const diff = Math.max(0, targetMs - Date.now())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

export default function CountdownBand() {
  const targetMs = new Date(PARTY_CONFIG.dateISO).getTime()
  const [timeLeft, setTimeLeft] = useState(() => calcRemaining(targetMs))

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(calcRemaining(targetMs))
    }, 1000)
    return () => clearInterval(id)
  }, [targetMs])

  const units = [
    { label: 'Días', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Horas', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutos', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Segundos', value: String(timeLeft.seconds).padStart(2, '0') },
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="px-4 py-12 max-w-2xl mx-auto"
    >
      <div className="gala-champagne-card rounded-3xl px-5 py-9 sm:px-8 text-center relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-44 rounded-full blur-3xl opacity-35"
          style={{ background: 'radial-gradient(circle, #E9CF89 0%, transparent 70%)' }}
        />

        <p className="relative text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold mb-2">
          Cuenta Regresiva
        </p>
        <h2 className="relative font-display text-2xl sm:text-3xl text-obsidian tracking-wide mb-2">
          Falta muy poco para celebrar
        </h2>
        <p className="relative font-serif italic text-bronze text-lg mb-7">
          {PARTY_CONFIG.dateDisplay} · {PARTY_CONFIG.reception.time}
        </p>

        <div className="relative grid grid-cols-4 gap-2.5 sm:gap-4 max-w-lg mx-auto">
          {units.map((u) => (
            <div
              key={u.label}
              className="rounded-2xl bg-white/85 border border-gold/35 py-4 px-2 shadow-sm"
            >
              <div className="font-display text-2xl sm:text-4xl font-semibold gold-foil-text leading-none">
                {u.value}
              </div>
              <div className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-bronze font-medium">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
