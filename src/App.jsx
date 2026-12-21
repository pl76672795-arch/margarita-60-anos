import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin,
  Clock,
  Sparkles,
  Volume2,
  VolumeX,
  CheckCircle2,
  Send,
  Heart,
  ChevronDown,
  Music,
  ExternalLink,
  MessageCircle,
} from 'lucide-react'
import { PARTY_CONFIG } from './config/partyConfig'
import EnvelopeGate from './components/EnvelopeGate'
import GoldParticles from './components/GoldParticles'
import CountdownBand from './components/CountdownBand'
import CalendarRevealSection from './components/CalendarRevealSection'
import DressCodeFigures from './components/DressCodeFigures'
import PasesGenerator from './components/PasesGenerator'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.7 },
}

const CYP_CATALOG_URL = 'https://cyp-catalogo-evento.vercel.app/'
const CYP_WHATSAPP_URL =
  'https://wa.me/51969277412?text=' +
  encodeURIComponent(
    'Hola CyP Invitaciones, vi la invitación digital de los 60 Años de Margarita y deseo cotizar una para mi evento.'
  )

export default function App() {
  const isPasesRoute =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/pases'

  if (isPasesRoute) {
    return <PasesGenerator />
  }

  return <InvitationExperience />
}

function InvitationExperience() {
  const [opened, setOpened] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [guestNameInput, setGuestNameInput] = useState('')
  const [guestCount, setGuestCount] = useState('1')
  const [attendance, setAttendance] = useState('si')
  const [guestNote, setGuestNote] = useState('')
  const audioRef = useRef(null)

  const urlPass = useMemo(() => {
    if (typeof window === 'undefined') return { name: '', passes: '' }
    const params = new URLSearchParams(window.location.search)
    return {
      name: params.get('para')?.trim() || '',
      passes: params.get('pases')?.trim() || '',
    }
  }, [])

  useEffect(() => {
    if (urlPass.name) setGuestNameInput(urlPass.name)
    if (urlPass.passes && /^\d+$/.test(urlPass.passes)) {
      setGuestCount(urlPass.passes)
    }
  }, [urlPass])

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.55
    audio
      .play()
      .then(() => setMusicOn(true))
      .catch(() => setMusicOn(false))
  }

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (musicOn) {
      audio.pause()
      setMusicOn(false)
    } else {
      startMusic()
    }
  }

  const handleRsvpSubmit = (e) => {
    e.preventDefault()
    const finalName = guestNameInput.trim() || 'Invitado'
    const statusText =
      attendance === 'si'
        ? `¡Sí asistiré! (${guestCount} ${Number(guestCount) === 1 ? 'persona' : 'personas'})`
        : 'Lamentablemente no podré asistir, les envío todo mi cariño.'
    const notePart = guestNote.trim() ? `\nMensaje para Margarita: ${guestNote.trim()}` : ''

    const message =
      `Hola, confirmo asistencia a los 60 Años de ${PARTY_CONFIG.honoreeName} (${PARTY_CONFIG.dateDisplay} · ${PARTY_CONFIG.reception.time}).\n` +
      `Nombre: ${finalName}\n` +
      `Respuesta: ${statusText}${notePart}`

    window.open(
      `https://wa.me/${PARTY_CONFIG.rsvpWhatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className="min-h-screen bg-ivory text-obsidian relative overflow-x-hidden selection:bg-gold-light/60 selection:text-obsidian">
      <audio ref={audioRef} src={PARTY_CONFIG.music.src} loop preload="auto" />

      <EnvelopeGate
        isOpen={opened}
        onOpen={() => setOpened(true)}
        onStartMusic={startMusic}
        guestName={urlPass.name}
        assignedPasses={Number(urlPass.passes) || 0}
      />

      <GoldParticles />

      {/* Botón flotante de música */}
      {opened && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={musicOn ? 'Pausar música' : 'Reproducir música'}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-white/92 backdrop-blur-md border border-gold/50 shadow-[0_10px_28px_rgba(138,104,34,0.2)] text-obsidian hover:bg-champagne transition"
        >
          <span
            className={`w-7 h-7 rounded-full bg-gradient-to-br from-gold-dark to-gold text-white flex items-center justify-center ${
              musicOn ? 'animate-spin-slow' : ''
            }`}
          >
            {musicOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-gold-dark font-semibold">
              {musicOn ? 'Sonando' : 'Música'}
            </span>
            <span className="block text-[11px] font-medium text-obsidian">
              {PARTY_CONFIG.music.title}
            </span>
          </span>
        </button>
      )}

      {/* HERO LUMINOSO PERLA & ORO */}
      <header className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-5 pt-16 pb-14 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-[1.02]"
          style={{ backgroundImage: `url('/assets/hero-gala.jpg')` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(253,251,247,0.72) 0%, rgba(253,251,247,0.58) 46%, rgba(253,251,247,0.94) 90%, #FDFBF7 100%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
          className="relative z-10 max-w-xl mx-auto"
        >
          {urlPass.name && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/88 border border-gold/45 shadow-sm mb-6">
              <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-obsidian font-semibold">
                Para {urlPass.name}
                {urlPass.passes ? ` · ${urlPass.passes} ${Number(urlPass.passes) === 1 ? 'pase' : 'pases'}` : ''}
              </span>
            </div>
          )}

          <p className="text-xs uppercase tracking-[0.36em] text-gold-dark font-semibold mb-3">
            {PARTY_CONFIG.themeLabel}
          </p>

          <div className="inline-flex items-center justify-center mb-3">
            <span className="font-display text-7xl sm:text-8xl font-semibold gold-foil-text leading-none">
              {PARTY_CONFIG.age}
            </span>
          </div>

          <p className="text-xs uppercase tracking-[0.34em] text-bronze font-semibold mb-2">
            {PARTY_CONFIG.subtitle}
          </p>

          <h1 className="font-display text-5xl sm:text-6xl text-obsidian tracking-[0.08em] mb-5">
            {PARTY_CONFIG.honoreeName}
          </h1>

          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-xs uppercase tracking-[0.28em] text-obsidian font-semibold">
              {PARTY_CONFIG.shortDate}
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold" />
          </div>

          <p className="font-serif italic text-xl sm:text-2xl text-obsidian-soft leading-relaxed max-w-md mx-auto">
            “{PARTY_CONFIG.headlineQuote}”
          </p>

          <div className="mt-7 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-gold/35 text-xs text-bronze">
            <Music className="w-3.5 h-3.5 text-gold-dark" />
            <span>
              {PARTY_CONFIG.music.title} · {PARTY_CONFIG.music.artist}
            </span>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 mt-10 text-gold-dark/80"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </header>

      <main className="relative z-10 pb-16">
        {/* CUENTA REGRESIVA */}
        <CountdownBand />

        {/* CALENDARIO ANIMADO DEL 28 + GOOGLE CALENDAR & .ICS */}
        <CalendarRevealSection />

        {/* RETRATO ESPECIAL DE MARGARITA + FRASE */}
        <motion.section {...fadeUp} className="px-4 py-12 max-w-2xl mx-auto">
          <div className="gala-champagne-card rounded-3xl p-5 sm:p-8 text-center">
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold mb-2">
              Con Todo Mi Corazón
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-obsidian tracking-wide mb-6">
              Seis Décadas de Amor
            </h2>

            <div className="mx-auto max-w-sm rounded-2xl overflow-hidden border-2 border-gold/45 shadow-[0_18px_42px_rgba(138,104,34,0.16)] bg-white p-2">
              <div className="rounded-xl overflow-hidden">
                <img
                  src={PARTY_CONFIG.photoSpotlight.src}
                  alt="Margarita celebrando sus 60 años"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>

            <div className="mt-6 max-w-md mx-auto">
              <Heart className="w-5 h-5 text-gold-dark mx-auto mb-3" />
              <p className="font-serif italic text-xl sm:text-2xl text-obsidian-soft leading-relaxed">
                “{PARTY_CONFIG.photoSpotlight.caption}”
              </p>
            </div>
          </div>
        </motion.section>

        {/* UBICACIÓN Y HORA (CENTRO DE CONVENCIONES ZOÉ · 1:00 P. M.) */}
        <motion.section {...fadeUp} className="px-4 py-12 max-w-2xl mx-auto">
          <div className="gala-card rounded-3xl overflow-hidden">
            <div className="relative h-52 sm:h-60 overflow-hidden">
              <img
                src={PARTY_CONFIG.reception.image}
                alt={PARTY_CONFIG.reception.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(43,33,22,0.12) 0%, rgba(253,251,247,0.92) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-0 right-0 text-center px-4">
                <p className="text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold">
                  Lugar de la Celebración
                </p>
              </div>
            </div>

            <div className="px-6 pb-8 pt-2 sm:px-8 text-center">
              <h2 className="font-display text-2xl sm:text-3xl text-obsidian tracking-wide mb-3">
                {PARTY_CONFIG.reception.title}
              </h2>

              <div className="inline-flex flex-wrap items-center justify-center gap-4 text-sm text-bronze mb-4">
                <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                  <Clock className="w-4 h-4 text-gold-dark" />
                  {PARTY_CONFIG.reception.time}
                </span>
                <span className="text-gold">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gold-dark" />
                  {PARTY_CONFIG.reception.address}
                </span>
              </div>

              <p className="font-serif italic text-lg text-bronze max-w-md mx-auto mb-6">
                {PARTY_CONFIG.reception.note}
              </p>

              <a
                href={PARTY_CONFIG.reception.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-white text-xs font-semibold uppercase tracking-[0.2em] shadow-md hover:brightness-105 transition"
              >
                <MapPin className="w-4 h-4" />
                Cómo llegar en Google Maps
              </a>
            </div>
          </div>
        </motion.section>

        {/* ITINERARIO */}
        <motion.section {...fadeUp} className="px-4 py-12 max-w-2xl mx-auto">
          <div className="gala-champagne-card rounded-3xl px-6 py-9 sm:px-9">
            <div className="text-center mb-8">
              <p className="text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold mb-2">
                Programa Especial
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-obsidian tracking-wide">
                Momentos de la Tarde
              </h2>
            </div>

            <div className="space-y-5 max-w-lg mx-auto">
              {PARTY_CONFIG.itinerary.map((item) => (
                <div
                  key={item.time}
                  className="flex items-start gap-4 rounded-2xl bg-white/82 border border-gold/30 p-4 shadow-sm"
                >
                  <div className="shrink-0 min-w-[84px] text-center py-1.5 px-2.5 rounded-xl bg-champagne border border-gold/40">
                    <span className="text-xs font-semibold text-gold-dark tracking-wide">
                      {item.time}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg text-obsidian">
                      {item.title}
                    </h3>
                    <p className="text-sm text-bronze mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CÓDIGO DE VESTIMENTA (SOLO FIGURAS DE VESTIDO Y TERNO) */}
        <motion.section {...fadeUp} className="px-4 py-12 max-w-2xl mx-auto">
          <div className="gala-card rounded-3xl px-6 py-9 sm:px-8 text-center">
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold mb-2">
              Código de Vestimenta
            </p>
            <div className="mt-5">
              <DressCodeFigures />
            </div>
          </div>
        </motion.section>

        {/* CONFIRMACIÓN DE ASISTENCIA (RSVP) */}
        <motion.section {...fadeUp} className="px-4 py-12 max-w-2xl mx-auto">
          <div className="gala-champagne-card rounded-3xl px-6 py-9 sm:px-9">
            <div className="text-center mb-7">
              <p className="text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold mb-2">
                Confirmación
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-obsidian tracking-wide mb-2">
                Confirma tu Asistencia
              </h2>
              <p className="font-serif italic text-lg text-bronze">
                Tu presencia hará este día aún más especial
              </p>
            </div>

            <form onSubmit={handleRsvpSubmit} className="space-y-4 max-w-md mx-auto">
              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-bronze font-semibold mb-1.5">
                  Tu nombre completo
                </label>
                <input
                  type="text"
                  required
                  value={guestNameInput}
                  onChange={(e) => setGuestNameInput(e.target.value)}
                  placeholder="Escribe tu nombre y apellido"
                  className="w-full rounded-xl bg-white border border-gold/40 px-4 py-3 text-sm text-obsidian placeholder:text-bronze/45 focus:outline-none focus:border-gold-dark"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttendance('si')}
                  className={`py-3 px-3 rounded-xl border text-xs font-semibold uppercase tracking-[0.14em] transition flex items-center justify-center gap-1.5 ${
                    attendance === 'si'
                      ? 'bg-gradient-to-r from-gold-dark to-gold text-white border-gold-dark shadow-sm'
                      : 'bg-white/85 text-obsidian border-gold/35 hover:bg-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Sí asistiré
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('no')}
                  className={`py-3 px-3 rounded-xl border text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    attendance === 'no'
                      ? 'bg-obsidian text-ivory border-obsidian shadow-sm'
                      : 'bg-white/85 text-obsidian border-gold/35 hover:bg-white'
                  }`}
                >
                  No podré ir
                </button>
              </div>

              {attendance === 'si' && (
                <div>
                  <label className="block text-xs uppercase tracking-[0.18em] text-bronze font-semibold mb-1.5">
                    Número de asistentes
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full rounded-xl bg-white border border-gold/40 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-gold-dark"
                  >
                    {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'persona' : 'personas'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-bronze font-semibold mb-1.5">
                  Mensaje o buenos deseos (opcional)
                </label>
                <textarea
                  rows={3}
                  value={guestNote}
                  onChange={(e) => setGuestNote(e.target.value)}
                  placeholder="Déjale un saludo especial a Margarita..."
                  className="w-full rounded-xl bg-white border border-gold/40 px-4 py-3 text-sm text-obsidian placeholder:text-bronze/45 focus:outline-none focus:border-gold-dark resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-white text-xs font-semibold uppercase tracking-[0.2em] shadow-md hover:brightness-105 transition"
              >
                <Send className="w-4 h-4" />
                Confirmar por WhatsApp
              </button>
            </form>
          </div>
        </motion.section>
      </main>

      <footer className="relative z-10 border-t border-gold/25 bg-champagne/65 py-10 px-4 pb-24 sm:pb-10 text-center">
        <p className="font-display text-lg text-obsidian tracking-widest">
          MARGARITA · 60 AÑOS
        </p>
        <p className="text-xs text-bronze mt-1">
          {PARTY_CONFIG.dateDisplay} · {PARTY_CONFIG.city}
        </p>

        <div className="mt-6 pt-5 border-t border-gold/25 max-w-md mx-auto">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold-dark font-semibold">
            Elaborado por CyP Invitaciones
          </p>
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={CYP_CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 border border-gold/45 text-obsidian text-[11px] font-semibold uppercase tracking-[0.14em] shadow-sm hover:bg-white transition"
            >
              <ExternalLink className="w-3.5 h-3.5 text-gold-dark" />
              Ver Catálogo
            </a>
            <a
              href={CYP_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-white text-[11px] font-semibold uppercase tracking-[0.14em] shadow-sm hover:brightness-105 transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
