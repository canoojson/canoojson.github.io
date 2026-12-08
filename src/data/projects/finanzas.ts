import type { Media, ProjectDetail } from '../projects.ts'

const dir = '/projects/finanzas'

// Capturas del móvil (402×874 puntos), con datos de ejemplo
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
      title: { es: 'Seis estilos y vista de escritorio', val: "Sis estils i vista d'escriptori", en: 'Six styles and a desktop view' },
      text: {
        es: 'Original, Aurora, Nítido, Editorial, Isla y Cristal, con colores personalizados. En pantallas grandes pasa a una barra lateral con gráfico de 12 meses.',
        val: 'Original, Aurora, Nítido, Editorial, Isla i Cristal, amb colors personalitzats. En pantalles grans passa a una barra lateral amb gràfic de 12 mesos.',
        en: 'Original, Aurora, Nítido, Editorial, Isla and Cristal, with custom colours. On large screens it switches to a sidebar with a 12-month chart.',
      },
    },
  ],

  screenshots: [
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
    pantalla('resumen-editorial', { es: 'Estilo Editorial', val: 'Estil Editorial', en: 'Editorial style' }),
    pantalla('resumen-cristal', { es: 'Estilo Cristal', val: 'Estil Cristal', en: 'Cristal style' }),
  ],

  install: {
    steps: [
      {
        es: 'Cada persona la despliega en su propia cuenta de Cloudflare: sus datos no salen de ella.',
        val: 'Cada persona la desplega en el seu propi compte de Cloudflare: les seues dades no n’ixen.',
        en: 'Everyone deploys it to their own Cloudflare account, so their data never leaves it.',
      },
      {
        es: 'Base de datos D1 con migraciones, subdominio propio y acceso con Cloudflare Access.',
        val: 'Base de dades D1 amb migracions, subdomini propi i accés amb Cloudflare Access.',
        en: 'D1 database with migrations, a custom subdomain and sign-in through Cloudflare Access.',
      },
      {
        es: 'En el móvil se instala desde el navegador con «Añadir a pantalla de inicio».',
        val: "En el mòbil s'instal·la des del navegador amb «Afegir a la pantalla d'inici».",
        en: 'On the phone it is installed from the browser with “Add to Home Screen”.',
      },
    ],
    note: {
      es: 'Cabe en el plan gratuito de Cloudflare. Las capturas usan datos de ejemplo.',
      val: 'Cap en el pla gratuït de Cloudflare. Les captures usen dades d’exemple.',
      en: 'It fits in the Cloudflare free plan. Screenshots use sample data.',
    },
    compat: [
      {
        label: { es: 'Móvil', val: 'Mòbil', en: 'Phone' },
        value: { es: 'PWA; avisos en iPhone desde iOS 16.4', val: 'PWA; avisos en iPhone des d’iOS 16.4', en: 'PWA; iPhone notifications from iOS 16.4' },
      },
      {
        label: { es: 'Servidor', val: 'Servidor', en: 'Server' },
        value: { es: 'Cloudflare Workers + D1', val: 'Cloudflare Workers + D1', en: 'Cloudflare Workers + D1' },
      },
    ],
  },
}
