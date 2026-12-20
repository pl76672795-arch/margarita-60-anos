import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  Camera,
  Clock,
  Crown,
  Disc3,
  Heart,
  MapPin,
  Music,
  Pause,
  Play,
  Send,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { PARTY_CONFIG } from './config/partyConfig'
import EnvelopeGate from './components/EnvelopeGate'
import CountdownBand from './components/CountdownBand'
import CalendarRevealSection from './components/CalendarRevealSection'
import GoldParticles from './components/GoldParticles'

function SectionOrnament() {
  return (
    <div className="my-4 flex items-center justify-center gap-3">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/70" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/70" />
    </div>
  )
}

export default function App() {
  const urlParams = useMemo(() => {
    if (typeof window === 'undefined') return { name: '', passes: '' }
    const sp = new URLSearchParams(window.location.search)
    return {
      name: (sp.get('invitado') || '').trim(),
      passes: (sp.get('pases') || '').trim(),
    }
  }, [])

  const assignedPasses = useMemo(() => {
    const n = parseInt(urlParams.passes, 10)
    return Number.isFinite(n) && n > 0 ? n : 0
  }, [urlParams.passes])

  const [isGateOpen, setIsGateOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioNotice, setAudioNotice] = useState('')
  const [rsvpName, setRsvpName] = useState(urlParams.name)
  const [rsvpStatus, setRsvpStatus] = useState('si')
  const [rsvpCount, setRsvpCount] = useState(() => (assignedPasses > 0 ? assignedPasses : 1))
  const [rsvpNote, setRsvpNote] = useState('')

  const audioRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })

  useEffect(() => {
    document.body.style.overflow = isGateOpen ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [isGateOpen])

  const tryPlayMusic = async () => {
    const el = audioRef.current
    if (!el) return
    try {
      await el.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }

  const handleOpenGate = () => {
    setIsGateOpen(true)
    tryPlayMusic()
  }

  const toggleMusic = async () => {
    const el = audioRef.current
    if (!el) return
    if (isPlaying) {
      el.pause()
      setIsPlaying(false)
      return
    }
    try {
      await el.play()
      setIsPlaying(true)
    } catch {
      setAudioNotice('Canción configurada: Dancing Queen · ABBA')
      setTimeout(() => setAudioNotice(''), 2800)
    }
  }

  const handleRsvpSubmit = (e) => {
    e.preventDefault()
    const guest = rsvpName.trim() || 'Invitado'
    const safeCount =
      assignedPasses > 0 ? Math.min(assignedPasses, Math.max(1, rsvpCount)) : 0
    const passesLine =
      assignedPasses > 0
        ? ` (${safeCount} de ${assignedPasses} ${assignedPasses === 1 ? 'pase asignado' : 'pases asignados'})`
        : ''
    const statusText =
      rsvpStatus === 'si'
        ? `Confirmo con mucha alegría mi asistencia a los 60 años de ${PARTY_CONFIG.honoreeName}${passesLine}.`
        : `Lamentablemente no podré asistir a los 60 años de ${PARTY_CONFIG.honoreeName}, pero les envío mis mejores deseos.`
    const noteText = rsvpNote.trim() ? `\nMensaje: ${rsvpNote.trim()}` : ''
    const fullMessage = `Hola, soy ${guest}. ${statusText}${noteText}`
    const waUrl = `https://wa.me/${PARTY_CONFIG.rsvpWhatsapp}?text=${encodeURIComponent(fullMessage)}`
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="relative min-h-screen bg-obsidian text-ivory">
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-40 h-1 origin-left bg-gradient-to-r from-gold-dark via-gold-light to-gold"
      />

      <GoldParticles />

      <audio ref={audioRef} src={PARTY_CONFIG.music.src} loop preload="none" />

      <EnvelopeGate
        isOpen={isGateOpen}
        onOpen={() => setIsGateOpen(true)}
        onStartMusic={tryPlayMusic}
        guestName={urlParams.name}
        assignedPasses={assignedPasses}
      />

      {/* Floating Gold Vinyl Music Button */}
      {isGateOpen && (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
          {audioNotice && (
            <div className="rounded-full border border-gold/50 bg-obsidian/95 px-3.5 py-1.5 font-sans text-[10px] font-medium text-gold-light shadow-lg">
              {audioNotice}
            </div>
          )}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label="Reproducir o pausar música"
            className="group flex items-center gap-2.5 rounded-full border border-gold/65 bg-obsidian/90 px-3.5 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:border-gold-light"
          >
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full border border-gold bg-gradient-to-br from-gold-dark via-gold to-gold-light text-obsidian ${
                isPlaying ? 'animate-spin-slow' : ''
              }`}
            >
              <Disc3 className="h-5 w-5" />
            </div>
            <div className="hidden pr-1 text-left sm:block">
              <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                {PARTY_CONFIG.music.title}
              </p>
              <p className="font-sans text-[10px] text-champagne/75">
                {PARTY_CONFIG.music.artist}
              </p>
            </div>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/15 text-gold-light">
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </span>
          </button>
        </div>
      )}

      {/* HERO SECTION */}
      <header className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16 text-center">
        <img
          src="/assets/hero-gala.jpg"
          alt="Gala Dorada 60 Años de Margarita"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/55 to-obsidian" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: isGateOpen ? 1 : 0, y: isGateOpen ? 0 : 28 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-obsidian/75 px-4 py-1.5 backdrop-blur-sm">
            <Crown className="h-3.5 w-3.5 text-gold-light" />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">
              {PARTY_CONFIG.themeLabel} · {PARTY_CONFIG.city}
            </span>
          </div>

          <div className="mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-full border border-gold/70 bg-obsidian/70 shadow-[0_0_40px_rgba(212,175,55,0.3)] backdrop-blur-sm">
            <div className="text-center">
              <span className="gold-foil-text block font-display text-4xl font-bold leading-none">
                {PARTY_CONFIG.age}
              </span>
              <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.26em] text-champagne/90">
                Años
              </span>
            </div>
          </div>

          <h1 className="gold-foil-text mt-5 font-display text-5xl font-bold tracking-[0.06em] sm:text-7xl">
            {PARTY_CONFIG.honoreeName}
          </h1>

          <p className="mt-2 font-serif text-2xl italic text-champagne sm:text-3xl">
            {PARTY_CONFIG.subtitle}
          </p>

          <SectionOrnament />

          <div className="inline-block rounded-full border border-gold/55 bg-obsidian/80 px-6 py-2.5 backdrop-blur-sm">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold-light sm:text-sm">
              {PARTY_CONFIG.dateDisplay}
            </p>
          </div>

          {urlParams.name && (
            <div className="mx-auto mt-6 max-w-md rounded-2xl border border-gold/45 bg-obsidian/85 px-5 py-3.5 backdrop-blur-md">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                Invitación Personalizada
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-ivory">
                {urlParams.name}
              </p>
              {assignedPasses > 0 && (
                <p className="mt-0.5 font-sans text-xs text-champagne/85">
                  Pases reservados: <strong className="text-gold-light">{assignedPasses}</strong>
                </p>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#ubicaciones"
              className="rounded-full border border-gold/70 bg-gold/15 px-6 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light transition hover:bg-gold hover:text-obsidian"
            >
              Ver Ubicaciones
            </a>
            <a
              href="#confirmar"
              className="rounded-full border border-gold-light bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-6 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-obsidian transition hover:brightness-110"
            >
              Confirmar Asistencia
            </a>
          </div>
        </motion.div>
      </header>

      {/* MAIN CONTENT */}
      <main className="relative z-10 mx-auto max-w-2xl space-y-10 px-4 pb-20 sm:px-6">
        {/* WELCOME MESSAGE */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="gala-card rounded-[2rem] p-7 text-center text-obsidian sm:p-10"
        >
          <Sparkles className="mx-auto h-6 w-6 text-gold-dark" />
          <p className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-dark">
            Un Día Para Celebrar La Vida
          </p>
          <p className="mt-4 font-serif text-2xl italic leading-relaxed text-obsidian sm:text-[26px]">
            «{PARTY_CONFIG.headlineQuote}»
          </p>
          <SectionOrnament />
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-bronze">
            Tu presencia será el mejor regalo en esta noche inolvidable
          </p>
        </motion.section>

        {/* COUNTDOWN */}
        <CountdownBand />

        {/* ANIMATED CALENDAR (TRIMMED 28 CIRCLE) */}
        <CalendarRevealSection />

        {/* LOCATIONS: MISA DE SALUD & RECEPCIÓN */}
        <section id="ubicaciones" className="scroll-mt-8 space-y-6">
          <div className="text-center">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-light">
              Lugar y Horario
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-ivory sm:text-3xl">
              Dónde Celebramos
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Misa de Salud */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="gala-card flex flex-col overflow-hidden rounded-[2rem] text-obsidian"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={PARTY_CONFIG.mass.image}
                  alt={PARTY_CONFIG.mass.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-gold-light bg-obsidian/90 px-4 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light">
                  {PARTY_CONFIG.mass.time}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                  Acción de Gracias
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-obsidian">
                  {PARTY_CONFIG.mass.title}
                </h3>
                <p className="mt-2 font-serif text-lg font-semibold text-bronze">
                  {PARTY_CONFIG.mass.place}
                </p>
                <p className="mt-1 font-sans text-xs text-obsidian/75">
                  {PARTY_CONFIG.mass.address}
                </p>
                <p className="mt-3 flex-1 font-serif text-base italic text-obsidian/80">
                  {PARTY_CONFIG.mass.note}
                </p>
                <a
                  href={PARTY_CONFIG.mass.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:bg-bronze"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Ver en Google Maps
                </a>
              </div>
            </motion.article>

            {/* Recepción */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08 }}
              className="gala-card flex flex-col overflow-hidden rounded-[2rem] text-obsidian"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={PARTY_CONFIG.reception.image}
                  alt={PARTY_CONFIG.reception.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-gold-light bg-obsidian/90 px-4 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light">
                  {PARTY_CONFIG.reception.time}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                  Fiesta Gala Dorada
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-obsidian">
                  {PARTY_CONFIG.reception.title}
                </h3>
                <p className="mt-2 font-serif text-lg font-semibold text-bronze">
                  {PARTY_CONFIG.reception.address}
                </p>
                <p className="mt-1 font-sans text-xs text-obsidian/75">
                  {PARTY_CONFIG.city}
                </p>
                <p className="mt-3 flex-1 font-serif text-base italic text-obsidian/80">
                  {PARTY_CONFIG.reception.note}
                </p>
                <a
                  href={PARTY_CONFIG.reception.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:bg-bronze"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Cómo Llegar
                </a>
              </div>
            </motion.article>
          </div>
        </section>

        {/* ITINERARY */}
        <section className="gala-dark-card rounded-[2rem] p-6 sm:p-10">
          <div className="text-center">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-light">
              Programa Especial
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-ivory sm:text-3xl">
              Itinerario de la Gala
            </h2>
          </div>

          <div className="mt-8 space-y-5 border-l-2 border-gold/45 pl-6">
            {PARTY_CONFIG.itinerary.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.1 }}
                className="relative rounded-2xl border border-gold/30 bg-obsidian/80 p-5"
              >
                <span className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-obsidian bg-gold-light shadow-[0_0_12px_rgba(244,220,150,0.85)]" />
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                  <Clock className="h-3 w-3" />
                  {item.time}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-ivory">
                  {item.title}
                </h3>
                <p className="mt-1 font-serif text-base italic text-champagne/80">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* DRESS CODE */}
        <section className="gala-card rounded-[2rem] p-6 text-center text-obsidian sm:p-10">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
            Código de Vestimenta
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.14em] text-obsidian sm:text-3xl">
            {PARTY_CONFIG.dressCode.title}
          </h2>
          <SectionOrnament />

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-gold/40 bg-ivory p-5 shadow-sm">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-gold-dark">
                Damas
              </p>
              <p className="mt-2 font-serif text-2xl font-semibold text-obsidian">
                {PARTY_CONFIG.dressCode.women}
              </p>
            </div>
            <div className="rounded-2xl border border-gold/40 bg-ivory p-5 shadow-sm">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-gold-dark">
                Caballeros
              </p>
              <p className="mt-2 font-serif text-2xl font-semibold text-obsidian">
                {PARTY_CONFIG.dressCode.men}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2.5">
            <span className="h-5 w-5 rounded-full border border-obsidian/20 bg-[#D4AF37]" title="Dorado" />
            <span className="h-5 w-5 rounded-full border border-obsidian/20 bg-[#F4DC96]" title="Champán" />
            <span className="h-5 w-5 rounded-full border border-obsidian/20 bg-[#14100B]" title="Negro" />
            <span className="h-5 w-5 rounded-full border border-obsidian/20 bg-[#FFFDF8]" title="Marfil" />
          </div>
          <p className="mt-3 font-serif text-base italic text-obsidian/80">
            {PARTY_CONFIG.dressCode.note}
          </p>
        </section>

        {/* GALLERY SLOT (READY FOR MARGARITA'S PHOTOS) */}
        <section className="gala-dark-card rounded-[2rem] p-6 text-center sm:p-10">
          <Camera className="mx-auto h-7 w-7 text-gold-light" />
          <p className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-light">
            Galería de Recuerdos
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-ivory sm:text-3xl">
            60 Años en Imágenes
          </h2>
          <p className="mx-auto mt-3 max-w-md font-serif text-lg italic text-champagne/80">
            Espacio reservado para la sesión de fotos de {PARTY_CONFIG.honoreeName}, listo para integrarse en esta sección con visor interactivo.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="flex aspect-[3/4] flex-col items-center justify-center rounded-2xl border border-dashed border-gold/45 bg-obsidian/70 p-3"
              >
                <Sparkles className="h-5 w-5 text-gold/70" />
                <span className="mt-2 font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-champagne/65">
                  Foto {n}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* MUSIC BANNER */}
        <section className="gala-dark-card flex flex-col items-center justify-between gap-4 rounded-[2rem] p-6 sm:flex-row sm:p-8">
          <div className="flex items-center gap-4 text-left">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold bg-gold/15 text-gold-light">
              <Music className="h-6 w-6" />
            </div>
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                Canción Oficial de la Celebración
              </p>
              <p className="font-serif text-2xl font-semibold text-ivory">
                {PARTY_CONFIG.music.title} · {PARTY_CONFIG.music.artist}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleMusic}
            className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-gold/15 px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:bg-gold hover:text-obsidian"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pausar' : 'Escuchar'}
          </button>
        </section>

        {/* RSVP SECTION */}
        <section
          id="confirmar"
          className="gala-card scroll-mt-8 rounded-[2rem] p-6 text-obsidian sm:p-10"
        >
          <div className="text-center">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
              Acompáñame
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.14em] text-obsidian sm:text-3xl">
              Confirmar Asistencia
            </h2>
            <p className="mt-2 font-serif text-lg italic text-obsidian/80">
              Será un honor compartir esta noche tan especial contigo.
            </p>
          </div>

          <form onSubmit={handleRsvpSubmit} className="mx-auto mt-7 max-w-md space-y-4">
            <div>
              <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian/80">
                Tu nombre completo
              </label>
              <input
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Ej. Familia Rodríguez"
                className="mt-1.5 w-full rounded-xl border border-gold/50 bg-ivory px-4 py-3 font-serif text-lg text-obsidian outline-none focus:border-obsidian"
              />
            </div>

            {assignedPasses > 0 && (
              <div className="rounded-xl border border-gold/45 bg-champagne/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-bronze">
                    <UserCheck className="h-3.5 w-3.5" />
                    Pases confirmados (máx. {assignedPasses})
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRsvpCount((c) => Math.max(1, c - 1))}
                      disabled={rsvpCount <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/60 bg-ivory font-bold text-obsidian disabled:opacity-35"
                    >
                      -
                    </button>
                    <span className="w-7 text-center font-display text-lg font-bold text-obsidian">
                      {rsvpCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setRsvpCount((c) => Math.min(assignedPasses, c + 1))}
                      disabled={rsvpCount >= assignedPasses}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/60 bg-ivory font-bold text-obsidian disabled:opacity-35"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRsvpStatus('si')}
                className={`rounded-xl border py-3 font-sans text-xs font-bold uppercase tracking-[0.16em] transition ${
                  rsvpStatus === 'si'
                    ? 'border-obsidian bg-obsidian text-gold-light shadow-md'
                    : 'border-gold/45 bg-ivory text-obsidian/80 hover:border-obsidian'
                }`}
              >
                Sí, asistiré
              </button>
              <button
                type="button"
                onClick={() => setRsvpStatus('no')}
                className={`rounded-xl border py-3 font-sans text-xs font-bold uppercase tracking-[0.16em] transition ${
                  rsvpStatus === 'no'
                    ? 'border-obsidian bg-obsidian text-gold-light shadow-md'
                    : 'border-gold/45 bg-ivory text-obsidian/80 hover:border-obsidian'
                }`}
              >
                No podré asistir
              </button>
            </div>

            <div>
              <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian/80">
                Mensaje de felicitación (opcional)
              </label>
              <textarea
                rows={3}
                value={rsvpNote}
                onChange={(e) => setRsvpNote(e.target.value)}
                placeholder={`Escribe un saludo especial para ${PARTY_CONFIG.honoreeName}...`}
                className="mt-1.5 w-full rounded-xl border border-gold/50 bg-ivory px-4 py-3 font-serif text-lg text-obsidian outline-none focus:border-obsidian"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-obsidian py-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-light shadow-lg transition hover:bg-bronze"
            >
              <Send className="h-4 w-4" />
              Enviar Confirmación por WhatsApp
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer className="pt-4 text-center">
          <Heart className="mx-auto h-5 w-5 text-gold" />
          <p className="mt-2 font-display text-lg font-semibold uppercase tracking-[0.2em] text-gold-light">
            {PARTY_CONFIG.honoreeName} · {PARTY_CONFIG.age} Años
          </p>
          <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.26em] text-champagne/65">
            {PARTY_CONFIG.shortDate} · {PARTY_CONFIG.city}
          </p>
          <p className="mt-4 font-sans text-[10px] tracking-[0.16em] text-champagne/45">
            Diseñado por CyP Invitaciones Digitales
          </p>
        </footer>
      </main>
    </div>
  )
}
