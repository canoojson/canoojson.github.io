import type { Media, ProjectDetail } from '../projects.ts'

const dir = '/projects/asistente'

// La isla real de la app, dibujada con frases de ejemplo sobre un fondo neutro
const isla = (nombre: string, caption: Media['caption']): Media => ({
  src: `${dir}/${nombre}.webp`,
  width: 1520,
  height: 460,
  caption,
})

export const asistenteDetail: ProjectDetail = {
  license: 'MIT',
  manualUrl: 'https://github.com/canoojson/Asistente#readme',

  features: [
    {
      title: { es: 'Todo en el Mac', val: 'Tot en el Mac', en: 'Everything on the Mac' },
      text: {
        es: 'Transcribe, piensa y habla en el propio equipo: ni la voz ni las peticiones pasan por un servidor de IA. Solo sale a internet para lo que lo necesita, como el tiempo, las noticias o los mapas.',
        val: 'Transcriu, pensa i parla en el mateix equip: ni la veu ni les peticions passen per un servidor d’IA. Només ix a internet per al que ho necessita, com l’oratge, les notícies o els mapes.',
        en: 'It transcribes, thinks and speaks on the machine itself: neither your voice nor your requests go through an AI server. It only goes online when needed, such as for weather, news or maps.',
      },
    },
    {
      title: { es: 'Sale del notch', val: 'Ix del notch', en: 'Comes out of the notch' },
      text: {
        es: 'Al activarlo, el notch se despliega: escribe tu frase según la dices, unas ondas siguen la voz y la respuesta se lee mientras suena. Se habla con una tecla o con «Oye, asistente», y también se le puede escribir.',
        val: 'En activar-lo, el notch es desplega: escriu la teua frase mentre la dius, unes ones seguixen la veu i la resposta es llig mentre sona. Se li parla amb una tecla o amb «Oye, asistente», i també se li pot escriure.',
        en: 'When activated, the notch unfolds: it writes your sentence as you say it, waves follow the voice and you can read the answer while it plays. Talk to it with a key or “Oye, asistente”, or type instead.',
      },
    },
    {
      title: { es: 'Dos modelos y código', val: 'Dos models i codi', en: 'Two models plus code' },
      text: {
        es: 'El modelo de Apple contesta lo cotidiano y Qwen3 8B, con MLX, lo complejo; comparten las mismas herramientas. Las órdenes frecuentes se resuelven por código, sin modelo, para que respondan siempre igual.',
        val: 'El model d’Apple contesta el quotidià i Qwen3 8B, amb MLX, el complex; compartixen les mateixes ferramentes. Les ordes freqüents es resolen per codi, sense model, perquè responguen sempre igual.',
        en: 'Apple’s model handles everyday requests and Qwen3 8B, through MLX, the complex ones; both share the same tools. Frequent commands are handled in code, with no model, so they always behave the same.',
      },
    },
    {
      title: { es: 'Maneja el Mac', val: 'Maneja el Mac', en: 'Controls the Mac' },
      text: {
        es: 'Apps, ventanas, archivos, volumen, música, temporizadores, notas, calendario y recordatorios. Entiende varias órdenes en una frase: «pon música, baja el brillo y avísame en 25 minutos».',
        val: 'Aplicacions, finestres, arxius, volum, música, temporitzadors, notes, calendari i recordatoris. Entén diverses ordes en una frase: «pon música, baja el brillo y avísame en 25 minutos».',
        en: 'Apps, windows, files, volume, music, timers, notes, calendar and reminders. It understands several commands in one sentence: “play music, lower the brightness and remind me in 25 minutes”.',
      },
    },
    {
      title: { es: 'Pregunta antes de actuar', val: 'Pregunta abans d’actuar', en: 'Asks before acting' },
      text: {
        es: 'Enviar un mensaje o borrar y mover algo de la agenda siempre pide un «sí», y la pregunta la redacta la app con los datos exactos, no el modelo. Los textos ajenos van a un modelo sin herramientas.',
        val: 'Enviar un missatge o esborrar i moure alguna cosa de l’agenda sempre demana un «sí», i la pregunta la redacta l’aplicació amb les dades exactes, no el model. Els textos d’altres van a un model sense ferramentes.',
        en: 'Sending a message, or deleting and moving calendar items, always needs a “yes”, and the app words that question with the exact data, not the model. Third-party text goes to a model with no tools.',
      },
    },
    {
      title: { es: 'Voz neuronal y sin claves', val: 'Veu neuronal i sense claus', en: 'Neural voice, no API keys' },
      text: {
        es: 'Habla castellano con Pocket TTS generado en el Mac, con ocho voces a elegir. Ninguna función exige claves de API ni cuentas de desarrollador, y admite órdenes propias con un fichero JSON.',
        val: 'Parla castellà amb Pocket TTS generat en el Mac, amb huit veus a triar. Cap funció exigix claus d’API ni comptes de desenvolupador, i admet ordes pròpies amb un fitxer JSON.',
        en: 'It speaks Spanish with Pocket TTS generated on the Mac, with eight voices to choose from. No feature requires API keys or developer accounts, and you can add your own commands with a JSON file.',
      },
    },
  ],

  screenshots: [
    isla('escuchando', { es: 'Escuchando: la frase aparece según la dices', val: 'Escoltant: la frase apareix mentre la dius', en: 'Listening: your sentence appears as you speak' }),
    isla('respuesta', { es: 'La respuesta, en voz y por escrito', val: 'La resposta, en veu i per escrit', en: 'The answer, spoken and written' }),
    isla('confirmar', { es: 'Confirmación antes de enviar un mensaje', val: "Confirmació abans d'enviar un missatge", en: 'Confirmation before sending a message' }),
    isla('escribir', { es: 'También se le puede escribir', val: 'També se li pot escriure', en: 'You can type to it too' }),
  ],

  install: {
    steps: [
      {
        es: 'Clona el repositorio y abre Asistente.xcodeproj en Xcode 27.',
        val: 'Clona el repositori i obri Asistente.xcodeproj en Xcode 27.',
        en: 'Clone the repository and open Asistente.xcodeproj in Xcode 27.',
      },
      {
        es: 'Instala el Metal Toolchain con «xcodebuild -downloadComponent MetalToolchain».',
        val: 'Instal·la el Metal Toolchain amb «xcodebuild -downloadComponent MetalToolchain».',
        en: 'Install the Metal Toolchain with “xcodebuild -downloadComponent MetalToolchain”.',
      },
      {
        es: 'Elige tu equipo de desarrollo en Signing & Capabilities y ejecuta con ⌘R.',
        val: 'Tria el teu equip de desenvolupament en Signing & Capabilities i executa amb ⌘R.',
        en: 'Pick your development team in Signing & Capabilities and run with ⌘R.',
      },
    ],
    note: {
      es: 'La primera vez descarga los modelos (unos 5 GB). Habla y entiende castellano. Las capturas muestran la interfaz real con frases de ejemplo.',
      val: 'La primera vegada descarrega els models (uns 5 GB). Parla i entén castellà. Les captures mostren la interfície real amb frases d’exemple.',
      en: 'It downloads the models on first launch (about 5 GB). It speaks and understands Spanish. Screenshots show the real interface with sample sentences.',
    },
    compat: [
      {
        label: { es: 'Equipo', val: 'Equip', en: 'Hardware' },
        value: { es: 'Mac con Apple Silicon', val: 'Mac amb Apple Silicon', en: 'Mac with Apple Silicon' },
      },
      {
        label: { es: 'Sistema', val: 'Sistema', en: 'System' },
        value: { es: 'macOS 27 con Apple Intelligence activado', val: 'macOS 27 amb Apple Intelligence activat', en: 'macOS 27 with Apple Intelligence turned on' },
      },
    ],
  },
}
