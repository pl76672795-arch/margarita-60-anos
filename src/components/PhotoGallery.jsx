import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { PARTY_CONFIG } from '../config/partyConfig'

export default function PhotoGallery() {
  const photos = PARTY_CONFIG.gallery
  const [index, setIndex] = useState(0)
  const touchStartX = useRef(null)

  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length)
  const next = () => setIndex((i) => (i + 1) % photos.length)

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) > 40) {
      if (delta < 0) next()
      else prev()
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7 }}
      className="px-4 py-12 max-w-2xl mx-auto"
    >
      <div className="gala-champagne-card rounded-3xl p-5 sm:p-8 text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-gold-dark font-semibold mb-2">
          Nuestros Recuerdos
        </p>
        <h2 className="font-display text-2xl sm:text-3xl text-obsidian tracking-wide mb-6">
          Seis Décadas de Amor
        </h2>

        {/* Visor principal adaptable sin franjas blancas vacías */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto max-w-md rounded-2xl overflow-hidden border-2 border-gold/45 shadow-[0_18px_42px_rgba(138,104,34,0.16)] bg-white p-2"
        >
          <div className="relative w-full rounded-xl overflow-hidden bg-champagne/40 flex items-center justify-center min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={photos[index].src}
                src={photos[index].src}
                alt={photos[index].alt}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.32 }}
                className="w-full h-auto max-h-[460px] object-cover rounded-xl select-none block"
                draggable={false}
              />
            </AnimatePresence>

            {/* Contador superior */}
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 border border-gold/40 text-[11px] font-semibold text-obsidian shadow-sm">
              {index + 1} / {photos.length}
            </div>

            {/* Flechas */}
            <button
              type="button"
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-gold/45 text-obsidian shadow-md flex items-center justify-center hover:bg-white transition"
            >
              <ChevronLeft className="w-5 h-5 text-gold-dark" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Foto siguiente"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-gold/45 text-obsidian shadow-md flex items-center justify-center hover:bg-white transition"
            >
              <ChevronRight className="w-5 h-5 text-gold-dark" />
            </button>
          </div>
        </div>

        {/* Tira de miniaturas */}
        <div className="mt-4 flex items-center justify-center gap-2 overflow-x-auto py-1 px-1">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver foto ${i + 1}`}
              className={`shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border-2 transition ${
                i === index
                  ? 'border-gold-dark scale-105 shadow-md'
                  : 'border-gold/30 opacity-65 hover:opacity-100'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="mt-6 max-w-md mx-auto">
          <Heart className="w-5 h-5 text-gold-dark mx-auto mb-3" />
          <p className="font-serif italic text-xl sm:text-2xl text-obsidian-soft leading-relaxed">
            “{PARTY_CONFIG.galleryQuote}”
          </p>
        </div>
      </div>
    </motion.section>
  )
}
