import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Download } from 'lucide-react'
import { PARTY_CONFIG } from '../config/partyConfig'

export default function CalendarRevealSection() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)

  // Auto-play seamlessly in loop when in view, pause when off-screen for smooth mobile performance
  useEffect(() => {
    const el = containerRef.current
    const vid = videoRef.current
    if (!el || !vid) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            vid.play().catch(() => {})
          } else {
            vid.pause()
          }
        })
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const googleCalUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(`60 Años de ${PARTY_CONFIG.honoreeName} · Gala Dorada`)}` +
    '&dates=20261228T170000Z/20261229T030000Z' +
    `&details=${encodeURIComponent('Misa de Salud (12:00 m.) y Recepción de Gala Dorada por los 60 años de Margarita. Dress Code: Mujeres vestido, Hombres terno.')}` +
    `&location=${encodeURIComponent('Jr. Miraflores 159, Huancayo, Perú')}`

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//CyP Invitaciones//Margarita 60//ES',
      'BEGIN:VEVENT',
      'DTSTART:20261228T170000Z',
      'DTEND:20261229T030000Z',
      `SUMMARY:60 Años de ${PARTY_CONFIG.honoreeName} · Gala Dorada`,
      'DESCRIPTION:Misa de Salud (12:00 m.) y Recepción Gala Dorada. Dress Code: Mujeres vestido, Hombres terno.',
      'LOCATION:Jr. Miraflores 159, Huancayo, Perú',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = '60-anos-margarita.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <motion.section
      ref={containerRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="gala-dark-card rounded-[2rem] p-5 text-center sm:p-8"
    >
      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-light">
        Save The Date
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-ivory sm:text-3xl">
        Reserva Este Día
      </h2>

      <div className="relative mx-auto mt-6 max-w-sm overflow-hidden rounded-[1.5rem] border-2 border-gold/60 bg-champagne shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
        <video
          ref={videoRef}
          src="/assets/calendario-28.mp4"
          poster="/assets/calendario-28-poster.jpg"
          autoPlay
          loop
          playsInline
          muted
          preload="auto"
          className="block h-auto w-full object-cover"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={googleCalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-gold/15 px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:bg-gold hover:text-obsidian"
        >
          <Calendar className="h-3.5 w-3.5" />
          Agendar en Google Calendar
        </a>
        <button
          type="button"
          onClick={handleDownloadIcs}
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-obsidian/70 px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne transition hover:border-gold-light hover:text-gold-light"
        >
          <Download className="h-3.5 w-3.5" />
          Guardar (.ics)
        </button>
      </div>
    </motion.section>
  )
}
