import type { Media, ProjectDetail } from '../projects.ts'

const dir = '/projects/finanzas'

// Capturas del móvil (402×874 puntos), con datos de ejemplo; las de la app nativa llevan el prefijo ios-
const pantalla = (nombre: string, caption: Media['caption']): Media => ({
  src: `${dir}/${nombre}.webp`,
  width: 402,
  height: 874,
  caption,
})

export const finanzasDetail: ProjectDetail = {
  features: [
    {
      title: { es: 'Lo que queda de verdad', val: 'El que queda de veritat', en: 'What is really left' },
      text: {
        es: 'El Resumen descuenta los recurrentes, las cuotas, las retenciones y lo apartado para ahorro: muestra con cuánto se termina el mes y con cuánto empieza el siguiente.',
        val: "El Resum descompta els recurrents, les quotes, les retencions i el que s'ha apartat per a estalvi: mostra amb quant s'acaba el mes i amb quant comença el següent.",
        en: 'The Summary subtracts recurring payments, instalments, holds and money set aside for savings: it shows how the month ends and how the next one starts.',
      },
    },
    {
      title: { es: 'Cuentas, tarjetas y financiaciones', val: 'Comptes, targetes i finançaments', en: 'Accounts, cards and loans' },
      text: {
        es: 'Tarjetas de crédito con día de corte y de cargo, préstamos y pagos a plazos con cuadro de amortización, y retenciones del banco (hotel, gasolinera, fianzas).',
        val: "Targetes de crèdit amb dia de tall i de càrrec, préstecs i pagaments a terminis amb quadre d'amortització, i retencions del banc (hotel, gasolinera, fiances).",
        en: 'Credit cards with statement and charge days, loans and instalment plans with an amortisation schedule, and bank holds (hotels, petrol stations, deposits).',
      },
    },
    {
      title: { es: 'Presupuestos y previsión', val: 'Pressupostos i previsió', en: 'Budgets and forecast' },
      text: {
        es: 'Presupuestos por categoría que se reinician al cobrar la nómina, con aviso al 90 %, y previsión de los meses futuros arrastrando lo que sobra.',
        val: 'Pressupostos per categoria que es reinicien en cobrar la nòmina, amb avís al 90 %, i previsió dels mesos futurs arrossegant el que sobra.',
        en: 'Per-category budgets that reset on payday, with an alert at 90 %, and a forecast of future months that carries over what is left.',
      },
    },
    {
      title: { es: 'Objetivos de ahorro', val: "Objectius d'estalvi", en: 'Savings goals' },
      text: {
        es: 'Con o sin meta, con aportación automática mensual que se puede cambiar o saltar un mes concreto, y una hucha.',
        val: 'Amb meta o sense, amb aportació automàtica mensual que es pot canviar o botar un mes concret, i una guardiola.',
        en: 'With or without a target, with an automatic monthly contribution that can be changed or skipped for a given month, and a piggy bank.',
      },
    },
    {
      title: { es: 'Todo automático en el servidor', val: 'Tot automàtic al servidor', en: 'Automated on the server' },
      text: {
        es: 'Un cron apunta cada hora los recurrentes y las cuotas que vencen, envía recordatorios con notificaciones push y genera un informe mensual en PDF.',
        val: 'Un cron apunta cada hora els recurrents i les quotes que vencen, envia recordatoris amb notificacions push i genera un informe mensual en PDF.',
        en: 'An hourly cron records due recurring payments and instalments, sends push reminders and builds a monthly PDF report.',
      },
    },
    {
      title: { es: 'Diseño Marcas y vista de escritorio', val: "Disseny Marques i vista d'escriptori", en: 'Marcas design and a desktop view' },
      text: {
        es: 'Un diseño nuevo, igual en la web y en el iPhone: el mes entero en un anillo de marcas finas con la de hoy en naranja, y los presupuestos medidos igual. Con modo oscuro y colores personalizados; los estilos anteriores siguen disponibles. En pantallas grandes pasa a dos columnas con barra lateral.',
        val: "Un disseny nou, igual en la web i en l’iPhone: el mes sencer en un anell de marques fines amb la d'avui en taronja, i els pressupostos mesurats igual. Amb mode fosc i colors personalitzats; els estils anteriors continuen disponibles. En pantalles grans passa a dues columnes amb barra lateral.",
        en: 'A new design, the same on the web and on the iPhone: the whole month in a ring of fine marks with today in orange, and budgets measured the same way. With dark mode and custom colours; the previous styles are still available. On large screens it switches to two columns with a sidebar.',
      },
    },
    {
      title: { es: 'App nativa para iPhone', val: 'Aplicació nativa per a iPhone', en: 'Native iPhone app' },
      text: {
        es: 'Todo lo de la web en SwiftUI y SwiftData, sin conexión y con desbloqueo por Face ID. Los cálculos se portaron de TypeScript a Swift y los tests los comparan con vectores generados por la web.',
        val: 'Tot el de la web en SwiftUI i SwiftData, sense connexió i amb desbloqueig per Face ID. Els càlculs es van portar de TypeScript a Swift i els tests els comparen amb vectors generats per la web.',
        en: 'Everything the web app does, in SwiftUI and SwiftData, offline and unlocked with Face ID. The calculations were ported from TypeScript to Swift and tests check them against vectors generated by the web app.',
      },
    },
    {
      title: { es: 'Web y iPhone sincronizados', val: 'Web i iPhone sincronitzats', en: 'Web and iPhone in sync' },
      text: {
        es: 'La app se vincula iniciando sesión y sincroniza en los dos sentidos con el servidor. Sin vincular, los datos no salen del iPhone.',
        val: "L'aplicació es vincula iniciant sessió i sincronitza en els dos sentits amb el servidor. Sense vincular, les dades no ixen de l'iPhone.",
        en: 'Sign in to link the app and it syncs both ways with the server. Unlinked, the data never leaves the iPhone.',
      },
    },
    {
      title: { es: 'Widgets, Cartera y Siri', val: 'Widgets, Cartera i Siri', en: 'Widgets, Wallet and Siri' },
      text: {
        es: 'Widgets de «Te queda», de presupuestos y de ahorro. Con App Intents, cada pago con Apple Pay se apunta solo desde Atajos, y «¿Cuánto me queda?» se pregunta a Siri.',
        val: "Widgets de «Et queda», de pressupostos i d'estalvi. Amb App Intents, cada pagament amb Apple Pay s'apunta sol des de Dreceres, i «Quant em queda?» es pregunta a Siri.",
        en: 'Widgets for what’s left, budgets and savings. With App Intents, every Apple Pay payment is logged automatically from Shortcuts, and you can ask Siri how much is left.',
      },
    },
  ],

  galleries: [
    {
      title: { es: 'Web', val: 'Web', en: 'Web' },
      items: [
    {
      src: `${dir}/escritorio.webp`,
      width: 1440,
      height: 900,
      caption: { es: 'Vista de escritorio', val: "Vista d'escriptori", en: 'Desktop view' },
    },
    pantalla('resumen', { es: 'Resumen del mes', val: 'Resum del mes', en: 'Monthly summary' }),
    pantalla('movimientos', { es: 'Movimientos', val: 'Moviments', en: 'Transactions' }),
    pantalla('ahorro', { es: 'Cuentas y objetivos de ahorro', val: "Comptes i objectius d'estalvi", en: 'Accounts and savings goals' }),
    pantalla('financiaciones', { es: 'Financiaciones', val: 'Finançaments', en: 'Loans' }),
    pantalla('retenciones', { es: 'Retenciones', val: 'Retencions', en: 'Holds' }),
    pantalla('resumen-oscuro', { es: 'Modo oscuro', val: 'Mode fosc', en: 'Dark mode' }),
    pantalla('resumen-colores', { es: 'Colores personalizados', val: 'Colors personalitzats', en: 'Custom colours' }),
      ],
    },
    {
      title: { es: 'App para iPhone', val: 'Aplicació per a iPhone', en: 'iPhone app' },
      items: [
        pantalla('ios-resumen', { es: 'Resumen', val: 'Resum', en: 'Summary' }),
        pantalla('ios-widgets', { es: 'Widgets en la pantalla de inicio', val: "Widgets a la pantalla d'inici", en: 'Home Screen widgets' }),
        pantalla('ios-movimientos', { es: 'Movimientos', val: 'Moviments', en: 'Transactions' }),
        pantalla('ios-ahorro', { es: 'Cuentas y ahorro', val: 'Comptes i estalvi', en: 'Accounts and savings' }),
        pantalla('ios-deudas', { es: 'Financiaciones', val: 'Finançaments', en: 'Loans' }),
        pantalla('ios-resumen-oscuro', { es: 'Modo oscuro', val: 'Mode fosc', en: 'Dark mode' }),
        pantalla('ios-resumen-colores', { es: 'Colores personalizados', val: 'Colors personalitzats', en: 'Custom colours' }),
        pantalla('ios-ajustes', { es: 'Ajustes', val: 'Ajustos', en: 'Settings' }),
      ],
    },
  ],

  install: {
    steps: [
      {
        es: 'Web: se abre en el navegador y en el móvil se instala con «Añadir a pantalla de inicio».',
        val: "Web: s'obri en el navegador i en el mòbil s'instal·la amb «Afegir a la pantalla d'inici».",
        en: 'Web: open it in the browser and install it on the phone with “Add to Home Screen”.',
      },
      {
        es: 'iPhone: la app funciona sola, sin cuenta, o se vincula con la cuenta de la web desde Ajustes para tener los mismos datos.',
        val: "iPhone: l'aplicació funciona sola, sense compte, o es vincula amb el compte de la web des d'Ajustos per a tindre les mateixes dades.",
        en: 'iPhone: the app works on its own, with no account, or can be linked to the web account from Settings to share the same data.',
      },
      {
        es: 'Cuentas: de momento el acceso es por invitación; el registro con pantalla de inicio de sesión propia está en camino.',
        val: "Comptes: de moment l'accés és per invitació; el registre amb pantalla d'inici de sessió pròpia està en camí.",
        en: 'Accounts: access is by invitation for now; sign-up with its own login screen is on the way.',
      },
    ],
    note: {
      es: 'Las capturas usan datos de ejemplo.',
      val: 'Les captures usen dades d’exemple.',
      en: 'Screenshots use sample data.',
    },
    compat: [
      {
        label: { es: 'Web', val: 'Web', en: 'Web' },
        value: { es: 'Cualquier navegador; como PWA, avisos en iPhone desde iOS 16.4', val: 'Qualsevol navegador; com a PWA, avisos en iPhone des d’iOS 16.4', en: 'Any browser; as a PWA, iPhone notifications from iOS 16.4' },
      },
      {
        label: { es: 'App para iPhone', val: 'Aplicació per a iPhone', en: 'iPhone app' },
        value: { es: 'iOS 26 o superior', val: 'iOS 26 o superior', en: 'iOS 26 or later' },
      },
      {
        label: { es: 'Servidor', val: 'Servidor', en: 'Server' },
        value: {
          es: 'Servidor propio, con Cloudflare Workers + D1 como respaldo',
          val: 'Servidor propi, amb Cloudflare Workers + D1 com a còpia de seguretat',
          en: 'Own server, with Cloudflare Workers + D1 as a fallback',
        },
      },
    ],
  },
}
