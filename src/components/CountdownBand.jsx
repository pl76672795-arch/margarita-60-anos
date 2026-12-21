import { useEffect, useState } from 'react'
import { PARTY_CONFIG } from '../config/partyConfig'

function getRemaining(targetMs) {
  const diff = Math.max(0, targetMs - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function CountdownBand() {
  const targetMs = new Date(PARTY_CONFIG.dateISO).getTime()
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(targetMs))

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getRemaining(targetMs)), 1000)
    return () => clearInterval(id)
  }, [targetMs])

  const units = [
    { label: 'Días', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Horas', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Min', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seg', value: String(timeLeft.seconds).padStart(2, '0') },
  ]

  return (
    <section className="gala-dark-card relative overflow-hidden rounded-[2rem] p-6 text-center sm:p-10">
      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-light">
        Cuenta Regresiva
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-ivory sm:text-3xl">
        Falta Muy Poco
      </h2>
      <p className="mt-1.5 font-serif text-lg italic text-champagne/80">
        {PARTY_CONFIG.dateDisplay} · {PARTY_CONFIG.city}
      </p>

      <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2.5 sm:gap-4">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-2xl border border-gold/35 bg-obsidian/80 px-2 py-3.5 shadow-inner"
          >
            <div className="font-display text-2xl font-bold text-gold-light sm:text-4xl">
              {u.value}
            </div>
            <div className="mt-1 font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-champagne/75">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
