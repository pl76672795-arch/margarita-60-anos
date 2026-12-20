import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FastForward, Sparkles } from 'lucide-react'
import { PARTY_CONFIG } from '../config/partyConfig'

export default function EnvelopeGate({ isOpen, onOpen, onStartMusic, guestName, assignedPasses }) {
  const [isOpening, setIsOpening] = useState(false)
  const videoRef = useRef(null)
  const fallbackTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current)
    }
  }, [])

  const finishOpen = () => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current)
      fallbackTimerRef.current = null
    }
    onOpen()
  }

  const handleTapOpen = async () => {
    if (isOpening) return
    setIsOpening(true)
    if (onStartMusic) onStartMusic()

    const vid = videoRef.current
    if (vid) {
      try {
        vid.currentTime = 0
        await vid.play()
        // Safety fallback in case a mobile browser stalls onEnded
        fallbackTimerRef.current = setTimeout(finishOpen, 6200)
        return
      } catch {
        // If playback is blocked, proceed gracefully
      }
    }
    finishOpen()
  }

  const handleSkip = () => {
    if (onStartMusic) onStartMusic()
    finishOpen()
  }

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-obsidian"
        >
          {/* Full-screen 64px-aligned Flow envelope video */}
          <video
            ref={videoRef}
            src="/assets/apertura-sobre.mp4"
            poster="/assets/sobre-margarita.jpg"
            playsInline
            muted
            preload="auto"
            onEnded={finishOpen}
            className="h-full w-full max-w-[540px] object-cover"
          />

          {/* Subtle vignette for top/bottom button legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian/80" />

          {/* Top Skip button (always accessible) */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-4 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-obsidian/75 px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-md transition hover:bg-gold hover:text-obsidian"
          >
            Saltar
            <FastForward className="h-3 w-3" />
          </button>

          {/* Personalized guest badge at top if opened via /pases */}
          {guestName && !isOpening && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute left-4 right-24 top-5 z-20 max-w-xs rounded-2xl border border-gold/45 bg-obsidian/80 px-4 py-2 text-left backdrop-blur-md"
            >
              <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Invitación para
              </p>
              <p className="truncate font-serif text-base font-semibold text-ivory">
                {guestName}
                {assignedPasses > 0 ? ` · ${assignedPasses} ${assignedPasses === 1 ? 'pase' : 'pases'}` : ''}
              </p>
            </motion.div>
          )}

          {/* Interactive tap target over the wax seal + bottom CTA */}
          {!isOpening && (
            <>
              <button
                type="button"
                onClick={handleTapOpen}
                aria-label={`Abrir invitación de los ${PARTY_CONFIG.age} años de ${PARTY_CONFIG.honoreeName}`}
                className="absolute left-1/2 top-1/2 z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none"
              />

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="absolute bottom-9 left-0 right-0 z-20 flex flex-col items-center px-5 text-center"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleTapOpen}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-gold-light/90 bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-[0_14px_38px_rgba(212,175,55,0.45)] transition hover:brightness-110"
                >
                  <Sparkles className="h-4 w-4" />
                  Abrir Invitación
                </motion.button>
                <p className="mt-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-champagne/80">
                  Toca el sello dorado para abrir
                </p>
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
