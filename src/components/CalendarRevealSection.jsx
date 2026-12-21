import { motion } from 'framer-motion'
import { CalendarPlus, Download } from 'lucide-react'
import { PARTY_CONFIG } from '../config/partyConfig'

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' +
  encodeURIComponent('60 Años de Margarita · Celebración Dorada') +
  '&dates=20261228T180000Z/20261229T040000Z' +
  '&details=' +
  encodeURIComponent(
    'Acompáñanos a celebrar los 60 años de Margarita en el Centro de Convenciones "Zoé" (Jr. Miraflores 159, Huancayo). Inicio: 1:00 p. m.'
  ) +
  '&location=' +
  encodeURIComponent('Centro de Convenciones "Zoé", Jr. Miraflores 159, Huancayo, Perú')

function downloadICS() {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CyP Invitaciones Digitales//Margarita 60 Anos//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:margarita-60-anos-20261228@cypinvitaciones.pe',
    'DTSTAMP:20261220T000000Z',
    'DTSTART:20261228T180000Z',
    'DTEND:20261229T040000Z',
    'SUMMARY:60 Años de Margarita · Celebración Dorada',
    'DESCRIPTION:Celebración por los 60 años de Margarita. Inicio: 1:00 p. m. en Centro de Convenciones "Zoé" (Jr. Miraflores 159\\, Huancayo).',
    'LOCATION:Centro de Convenciones "Zoé"\\, Jr. Miraflores 159\\, Huancayo\\, Perú',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', '60-Anos-Margarita-28-Dic-2026.ics')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export default function CalendarRevealSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="px-4 py-12 max-w-2xl mx-auto"
    >
      <div className="gala-card rounded-3xl px-5 py-9 sm:px-8 text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold mb-2">
          Reserva la Fecha
        </p>
        <h2 className="font-display text-2xl sm:text-3xl text-obsidian tracking-wide mb-2">
          Lunes 28 de Diciembre
        </h2>
        <p className="font-serif italic text-bronze text-lg mb-7">
          Un día dorado para guardar en el corazón · {PARTY_CONFIG.reception.time}
        </p>

        <div className="mx-auto max-w-[300px] sm:max-w-[330px] rounded-2xl overflow-hidden border border-gold/45 shadow-[0_14px_38px_rgba(138,104,34,0.16)] bg-champagne">
          <video
            src="/assets/calendario-28.mp4"
            poster="/assets/calendario-28-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-auto block"
          />
        </div>

        <p className="mt-6 text-xs uppercase tracking-[0.26em] text-bronze/90">
          Agrégala a tu calendario
        </p>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md hover:brightness-105 transition"
          >
            <CalendarPlus className="w-4 h-4" />
            Google Calendar
          </a>

          <button
            type="button"
            onClick={downloadICS}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/90 border border-gold/50 text-obsidian text-xs font-semibold uppercase tracking-[0.18em] shadow-sm hover:bg-champagne transition"
          >
            <Download className="w-4 h-4 text-gold-dark" />
            Descargar .ics
          </button>
        </div>
      </div>
    </motion.section>
  )
}
