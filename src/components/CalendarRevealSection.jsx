import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'

export default function CalendarRevealSection() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [hasPlayed, setHasPlayed] = useState(false)
  const [isEnded, setIsEnded] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    const vid = videoRef.current
    if (!el || !vid) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayed) {
            setHasPlayed(true)
            vid.currentTime = 0
            vid.play().catch(() => {})
          }
        })
      },
      { threshold: 0.45 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [hasPlayed])

  const handleReplay = () => {
    const vid = videoRef.current
    if (!vid) return
    setIsEnded(false)
    vid.currentTime = 0
    vid.play().catch(() => {})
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
          playsInline
          muted
          preload="metadata"
          onEnded={() => setIsEnded(true)}
          className="block h-auto w-full object-cover"
        />
      </div>

      {isEnded && (
        <button
          type="button"
          onClick={handleReplay}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-obsidian/70 px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:bg-gold/15"
        >
          <RotateCcw className="h-3 w-3" />
          Repetir animación
        </button>
      )}
    </motion.section>
  )
}
