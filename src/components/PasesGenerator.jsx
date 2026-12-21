import { useState } from 'react'
import { Copy, Check, Send, Sparkles, Users, ArrowLeft } from 'lucide-react'
import { PARTY_CONFIG } from '../config/partyConfig'

export default function PasesGenerator() {
  const [guestName, setGuestName] = useState('')
  const [passes, setPasses] = useState('2')
  const [copied, setCopied] = useState(false)

  const baseUrl = 'https://margarita-60-years.vercel.app'
  const cleanName = guestName.trim()

  const inviteUrl = cleanName
    ? `${baseUrl}/?para=${encodeURIComponent(cleanName)}&pases=${encodeURIComponent(passes)}`
    : baseUrl

  const whatsappMessage = cleanName
    ? `Hola ${cleanName}, con mucho cariño te invito a celebrar los 60 años de ${PARTY_CONFIG.honoreeName} el ${PARTY_CONFIG.dateDisplay} desde la ${PARTY_CONFIG.reception.time} en ${PARTY_CONFIG.reception.title} (${PARTY_CONFIG.reception.address}). Hemos reservado ${passes} ${Number(passes) === 1 ? 'pase' : 'pases'} para ti. Abre tu invitación aquí: ${inviteUrl}`
    : `Con mucho cariño te invito a celebrar los 60 años de ${PARTY_CONFIG.honoreeName} el ${PARTY_CONFIG.dateDisplay} desde la ${PARTY_CONFIG.reception.time} en ${PARTY_CONFIG.reception.title}. Abre tu invitación aquí: ${inviteUrl}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const handleWhatsAppShare = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-ivory text-obsidian px-4 py-10">
      <div className="max-w-xl mx-auto">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-dark hover:text-obsidian mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Ver invitación
        </a>

        <div className="gala-card rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-gold-dark text-xs uppercase tracking-[0.28em] font-semibold mb-2">
            <Sparkles className="w-4 h-4" />
            Generador Privado de Pases
          </div>
          <h1 className="font-display text-2xl sm:text-3xl text-obsidian mb-2">
            60 Años de {PARTY_CONFIG.honoreeName}
          </h1>
          <p className="text-sm text-bronze mb-6">
            Escribe el nombre del invitado o familia y la cantidad de pases para generar un enlace personalizado listo para compartir por WhatsApp.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-bronze font-semibold mb-2">
                Nombre del invitado o familia
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Ej. Familia Quispe Paredes"
                className="w-full rounded-xl bg-white border border-gold/40 px-4 py-3 text-sm text-obsidian placeholder:text-bronze/45 focus:outline-none focus:border-gold-dark"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-bronze font-semibold mb-2">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-gold-dark" />
                  Cantidad de pases
                </span>
              </label>
              <select
                value={passes}
                onChange={(e) => setPasses(e.target.value)}
                className="w-full rounded-xl bg-white border border-gold/40 px-4 py-3 text-sm text-obsidian focus:outline-none focus:border-gold-dark"
              >
                {['1', '2', '3', '4', '5', '6', '8', '10'].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === '1' ? 'pase' : 'pases'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-champagne/70 border border-gold/35 p-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-bronze font-semibold mb-1.5">
              Enlace personalizado
            </p>
            <p className="text-xs text-obsidian break-all font-mono">{inviteUrl}</p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white border border-gold/50 text-obsidian text-xs font-semibold uppercase tracking-[0.18em] hover:bg-champagne transition"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4 text-gold-dark" />}
              {copied ? 'Enlace copiado' : 'Copiar enlace'}
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md hover:brightness-105 transition"
            >
              <Send className="w-4 h-4" />
              Enviar por WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
