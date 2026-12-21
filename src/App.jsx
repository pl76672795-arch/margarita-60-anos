import { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin,
  Clock,
  Sparkles,
  Volume2,
  VolumeX,
  ChevronDown,
  Music,
  Heart,
  ExternalLink,
  MessageCircle,
} from 'lucide-react'
import { PARTY_CONFIG } from './config/partyConfig'
import EnvelopeGate from './components/EnvelopeGate'
import GoldParticles from './components/GoldParticles'
import CountdownBand from './components/CountdownBand'
import CalendarRevealSection from './components/CalendarRevealSection'
import PhotoGallery from './components/PhotoGallery'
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
  const audioRef = useRef(null)

  const urlPass = useMemo(() => {
    if (typeof window === 'undefined') return { name: '', passes: '' }
    const params = new URLSearchParams(window.location.search)
    return {
      name: params.get('para')?.trim() || '',
      passes: params.get('pases')?.trim() || '',
    }
  }, [])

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

      <main className="relative z-10 pb-14">
        {/* CUENTA REGRESIVA */}
        <CountdownBand />

        {/* CALENDARIO ANIMADO DEL 28 + GOOGLE CALENDAR & .ICS */}
        <CalendarRevealSection />

        {/* GALERÍA FAMILIAR DE MARGARITA + FRASE */}
        <PhotoGallery />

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

        {/* PALABRAS FINALES DE DESPEDIDA Y GRATITUD */}
        <motion.section {...fadeUp} className="px-4 pt-6 pb-8 max-w-2xl mx-auto">
          <div className="gala-champagne-card rounded-3xl px-7 py-10 sm:px-10 text-center relative overflow-hidden">
            <div
              className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 w-72 h-40 rounded-full blur-3xl opacity-35"
              style={{ background: 'radial-gradient(circle, #E9CF89 0%, transparent 72%)' }}
            />

            <div className="relative flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" />
              <Heart className="w-4 h-4 text-gold-dark" />
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold" />
            </div>

            <p className="relative text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold mb-3">
              Te Espero con Alegría
            </p>

            <h2 className="relative font-display text-2xl sm:text-3xl text-obsidian tracking-wide mb-4">
              Gracias por ser parte de mi historia
            </h2>

            <p className="relative font-serif italic text-xl sm:text-2xl text-obsidian-soft leading-relaxed max-w-lg mx-auto">
              “Tu presencia y tu cariño son el mejor regalo al cumplir estos 60 años. Será una alegría enorme abrazarte, brindar y celebrar juntos una tarde que quedará para siempre en mi corazón.”
            </p>

            <div className="relative mt-7 pt-5 border-t border-gold/25 max-w-xs mx-auto">
              <p className="text-[11px] uppercase tracking-[0.26em] text-bronze">
                Con todo mi cariño
              </p>
              <p className="font-display text-2xl gold-foil-text tracking-[0.14em] mt-1">
                {PARTY_CONFIG.honoreeName}
              </p>
            </div>
          </div>
        </motion.section>
      </main>

      {/* PIE DE PÁGINA DISCRETO */}
      <footer className="relative z-10 border-t border-gold/20 bg-champagne/45 py-7 px-4 pb-24 sm:pb-8 text-center">
        <p className="font-display text-sm text-obsidian/85 tracking-[0.22em]">
          MARGARITA · 60 AÑOS
        </p>
        <p className="text-[11px] text-bronze/80 mt-0.5">
          {PARTY_CONFIG.dateDisplay} · {PARTY_CONFIG.city}
        </p>

        <div className="mt-4 pt-3.5 border-t border-gold/15 max-w-xs mx-auto flex flex-col items-center gap-1.5">
          <p className="text-[10px] tracking-[0.18em] uppercase text-bronze/65">
            Elaborado por CyP Invitaciones
          </p>
          <div className="flex items-center justify-center gap-3 text-[11px] text-bronze/75">
            <a
              href={CYP_CATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-gold-dark transition underline decoration-gold/40 underline-offset-4"
            >
              <ExternalLink className="w-3 h-3 text-gold-dark/75" />
              Catálogo
            </a>
            <span className="text-gold/50">·</span>
            <a
              href={CYP_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-gold-dark transition underline decoration-gold/40 underline-offset-4"
            >
              <MessageCircle className="w-3 h-3 text-gold-dark/75" />
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
