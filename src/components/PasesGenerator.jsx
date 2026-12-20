import { useMemo, useState } from 'react'
import { Check, Copy, ExternalLink, Send, Sparkles } from 'lucide-react'
import { PARTY_CONFIG } from '../config/partyConfig'

export default function PasesGenerator() {
  const [guest, setGuest] = useState('')
  const [passes, setPasses] = useState(2)
  const [copied, setCopied] = useState(false)

  const generatedUrl = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : ''
    const params = new URLSearchParams()
    if (guest.trim()) params.set('invitado', guest.trim())
    if (passes > 0) params.set('pases', String(passes))
    const qs = params.toString()
    return qs ? `${origin}/?${qs}` : origin
  }, [guest, passes])

  const whatsappShareUrl = useMemo(() => {
    const saludo = guest.trim() ? `Hola ${guest.trim()}, ` : 'Hola, '
    const pasesLine =
      passes === 1
        ? 'Hemos reservado 1 pase especial para ti.'
        : `Hemos reservado ${passes} pases especiales para ustedes.`
    const text =
      `${saludo}con mucha alegría te invitamos a celebrar los 60 años de ${PARTY_CONFIG.honoreeName} este ${PARTY_CONFIG.dateDisplay} en ${PARTY_CONFIG.city}.\n\n` +
      `${pasesLine}\n\n` +
      `Abre tu invitación personalizada aquí:\n${generatedUrl}`
    return `https://wa.me/?text=${encodeURIComponent(text)}`
  }, [guest, passes, generatedUrl])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // ignore
    }
  }

  return (
    <div className="min-h-screen bg-obsidian px-4 py-10 text-ivory">
      <div className="mx-auto max-w-lg rounded-[2rem] border border-gold/45 bg-obsidian-soft p-6 shadow-2xl sm:p-8">
        <div className="text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/10 px-4 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            <Sparkles className="h-3.5 w-3.5" />
            Panel Privado de Pases
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.12em] text-gold-light sm:text-3xl">
            60 Años de {PARTY_CONFIG.honoreeName}
          </h1>
          <p className="mt-1.5 font-serif text-lg italic text-champagne/80">
            Genera enlaces personalizados con pases limitados para cada invitado o familia.
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Nombre del invitado o familia
            </label>
            <input
              type="text"
              value={guest}
              onChange={(e) => setGuest(e.target.value)}
              placeholder="Ej. Familia Pérez Gómez"
              className="mt-1.5 w-full rounded-xl border border-gold/40 bg-obsidian px-4 py-3 font-serif text-lg text-ivory outline-none focus:border-gold-light"
            />
          </div>

          <div>
            <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Cantidad de pases asignados
            </label>
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPasses((p) => Math.max(1, p - 1))}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/45 bg-obsidian text-xl font-bold text-gold-light hover:bg-gold/15"
              >
                -
              </button>
              <div className="flex-1 rounded-xl border border-gold/30 bg-obsidian py-2.5 text-center font-display text-xl font-bold text-ivory">
                {passes} {passes === 1 ? 'Pase' : 'Pases'}
              </div>
              <button
                type="button"
                onClick={() => setPasses((p) => Math.min(12, p + 1))}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/45 bg-obsidian text-xl font-bold text-gold-light hover:bg-gold/15"
              >
                +
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-gold/30 bg-obsidian/90 p-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne/70">
              Enlace personalizado generado
            </p>
            <p className="mt-1.5 break-all font-sans text-xs text-gold-light">{generatedUrl}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/65 bg-gold/15 px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light transition hover:bg-gold hover:text-obsidian"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Enlace Copiado' : 'Copiar Enlace'}
            </button>

            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-light bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-obsidian transition hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              Enviar por WhatsApp
            </a>
          </div>

          <div className="pt-2 text-center">
            <a
              href={generatedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-champagne/75 hover:text-gold-light"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Probar vista previa del pase
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
