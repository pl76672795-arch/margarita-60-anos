export const PARTY_CONFIG = {
  honoreeName: 'Margarita',
  age: 60,
  subtitle: 'Mis 60 Años',
  themeLabel: 'Gala Dorada',
  headlineQuote:
    'Sesenta años de vida, amor, gratitud y momentos inolvidables que deseo celebrar junto a quienes iluminan mi camino.',
  dateISO: '2026-12-28T12:00:00-05:00',
  dateDisplay: 'Lunes 28 de Diciembre de 2026',
  shortDate: '28 · DIC · 2026',
  city: 'Huancayo, Perú',

  // Reemplazar con el número de WhatsApp de la clienta cuando lo confirme (formato 519XXXXXXXX)
  rsvpWhatsapp: '51969277412',

  music: {
    title: 'Dancing Queen',
    artist: 'ABBA',
    // Colocar el archivo MP3 en public/assets/dancing-queen.mp3 cuando se agregue la pista
    src: '/assets/dancing-queen.mp3',
  },

  mass: {
    title: 'Misa de Salud',
    time: '12:00 m.',
    place: 'Iglesia por confirmar',
    address: 'Huancayo, Perú',
    note: 'Acompáñanos a dar gracias a Dios por estos 60 años de vida y bendiciones.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Huancayo,+Peru',
    image: '/assets/iglesia-misa.jpg',
  },

  reception: {
    title: 'Recepción & Brindis',
    time: 'A continuación',
    place: 'Celebración Gala Dorada',
    address: 'Jr. Miraflores 159, Huancayo',
    note: 'Brindis de honor, almuerzo de gala y fiesta para celebrar juntos.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jr.+Miraflores+159,+Huancayo,+Peru',
    image: '/assets/salon-gala.jpg',
  },

  itinerary: [
    {
      time: '12:00 m.',
      title: 'Misa de Salud',
      detail: 'Acción de gracias por los 60 años de vida de Margarita.',
    },
    {
      time: 'Recepción',
      title: 'Bienvenida & Brindis de Honor',
      detail: 'Jr. Miraflores 159, Huancayo · Recibimiento y sesión de fotos.',
    },
    {
      time: 'Celebración',
      title: 'Almuerzo de Gala & Música',
      detail: 'Compartiendo alegría, música y baile al ritmo de Dancing Queen.',
    },
  ],

  dressCode: {
    title: 'Elegante / Gala',
    women: 'Vestido elegante',
    men: 'Terno',
    note: 'Sugerencia de tonos: dorado, champán, negro o colores de gala.',
  },

  // Listo para agregar las fotos reales de Margarita en public/assets/foto-1.jpg ...
  photos: [],
}
