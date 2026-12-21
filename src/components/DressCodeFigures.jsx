export default function DressCodeFigures() {
  return (
    <div
      className="flex items-center justify-center gap-10 sm:gap-14 py-2"
      aria-label="Código de vestimenta: vestido y terno"
    >
      {/* Silueta elegante de Vestido */}
      <div className="flex flex-col items-center">
        <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl bg-white/85 border border-gold/35 shadow-sm flex items-center justify-center p-3">
          <svg
            viewBox="0 0 80 112"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Vestido"
          >
            <defs>
              <linearGradient id="goldDressGrad" x1="12" y1="8" x2="68" y2="104" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#9A7420" />
                <stop offset="48%" stopColor="#D4AA4A" />
                <stop offset="100%" stopColor="#8A6418" />
              </linearGradient>
            </defs>
            {/* Tirantes y escote corazón */}
            <path
              d="M31 12 L28 24 C28 24 34 29 40 26 C46 29 52 24 52 24 L49 12"
              stroke="url(#goldDressGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Corpiño ceñido */}
            <path
              d="M28 24 L31 44 L49 44 L52 24 C47 28 43 28 40 25.5 C37 28 33 28 28 24 Z"
              fill="url(#goldDressGrad)"
              fillOpacity="0.92"
            />
            {/* Cinturón dorado */}
            <rect x="30" y="42.5" width="20" height="3.6" rx="1.8" fill="#7B5812" />
            {/* Falda larga fluida */}
            <path
              d="M31 46 C24 62 15 84 11 101 C22 104 31 105 40 105 C49 105 58 104 69 101 C65 84 56 62 49 46 Z"
              fill="url(#goldDressGrad)"
            />
            {/* Pliegues sutiles de luz */}
            <path
              d="M36 52 C33 70 29 86 27 102 M44 52 C47 70 51 86 53 102"
              stroke="#FDFBF7"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Separador fino dorado */}
      <div className="h-20 w-px bg-gradient-to-b from-transparent via-gold/55 to-transparent" />

      {/* Silueta elegante de Terno */}
      <div className="flex flex-col items-center">
        <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl bg-white/85 border border-gold/35 shadow-sm flex items-center justify-center p-3">
          <svg
            viewBox="0 0 80 112"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Terno"
          >
            <defs>
              <linearGradient id="goldSuitGrad" x1="12" y1="8" x2="68" y2="106" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8A6418" />
                <stop offset="50%" stopColor="#C89E3C" />
                <stop offset="100%" stopColor="#7A5612" />
              </linearGradient>
            </defs>
            {/* Saco formal */}
            <path
              d="M27 14 L15 21 L12 58 L20 59 L23 34 L24 66 L56 66 L57 34 L60 59 L68 58 L65 21 L53 14 L40 36 Z"
              fill="url(#goldSuitGrad)"
            />
            {/* Solapa interior y camisa en V */}
            <path d="M29 14 L40 36 L51 14 Z" fill="#FDFBF7" />
            {/* Corbata / michi elegante */}
            <path d="M38 18 L42 18 L43 30 L40 35 L37 30 Z" fill="#7B5812" />
            <circle cx="40" cy="43" r="1.6" fill="#FDFBF7" fillOpacity="0.8" />
            <circle cx="40" cy="51" r="1.6" fill="#FDFBF7" fillOpacity="0.8" />
            {/* Pantalón de vestir */}
            <path
              d="M25 67 L38.5 67 L37.5 104 L26 104 Z M41.5 67 L55 67 L54 104 L42.5 104 Z"
              fill="url(#goldSuitGrad)"
              fillOpacity="0.94"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
