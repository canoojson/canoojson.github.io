import type { Media, ProjectDetail } from '../projects.ts'

const dir = '/projects/moute'

// Capturas de la app en producción (móvil de 390×844 puntos), con datos en directo
const pantalla = (nombre: string, caption: Media['caption']): Media => ({
  src: `${dir}/${nombre}.webp`,
  width: 390,
  height: 844,
  caption,
})

export const mouteDetail: ProjectDetail = {
  features: [
    {
      title: { es: 'Planificador puerta a puerta', val: 'Planificador porta a porta', en: 'Door-to-door planner' },
      text: {
        es: 'De una dirección, un local o unas coordenadas a otra, con «salir ahora», «salir a las…» o «llegar a las…». El algoritmo RAPTOR calcula las rutas en el propio móvil en unos 100 ms.',
        val: "D'una adreça, un local o unes coordenades a una altra, amb «eixir ara», «eixir a les…» o «arribar a les…». L'algorisme RAPTOR calcula les rutes en el mateix mòbil en uns 100 ms.",
        en: 'From an address, a place or coordinates to another, with “leave now”, “leave at…” or “arrive by…”. The RAPTOR algorithm computes routes on the phone itself in about 100 ms.',
      },
    },
    {
      title: { es: 'Rutas con el tiempo real', val: 'Rutes amb el temps real', en: 'Routes with live data' },
      text: {
        es: 'Consulta los paneles de las paradas donde hay que subir y recalcula con los retrasos, descarta los viajes que no van a pasar y convierte los avisos de obras en tramos cortados.',
        val: 'Consulta els panells de les parades on cal pujar i recalcula amb els retards, descarta els viatges que no passaran i convertix els avisos d’obres en trams tallats.',
        en: 'It checks the arrival boards at the boarding stops and recalculates with delays, drops trips that will not run and turns roadwork alerts into closed sections.',
      },
    },
    {
      title: { es: 'Vehículos en el mapa', val: 'Vehicles en el mapa', en: 'Vehicles on the map' },
      text: {
        es: 'Autobuses, metros y tranvías de las tres operadoras a la vez: con GPS cuando lo publican y, si no, estimados con el horario y corregidos con el retraso de los paneles.',
        val: 'Autobusos, metros i tramvies de les tres operadores alhora: amb GPS quan el publiquen i, si no, estimats amb l’horari i corregits amb el retard dels panells.',
        en: 'Buses, metros and trams from all three operators at once: with GPS when they publish it and, otherwise, estimated from the timetable and corrected with the boards’ delay.',
      },
    },
    {
      title: { es: 'Paradas y líneas', val: 'Parades i línies', en: 'Stops and lines' },
      text: {
        es: 'Próximas salidas mezclando directo y horario, con retrasos y «según el tiempo real, no pasa». Cada línea con su recorrido por sentido y el horario de cualquier día.',
        val: 'Pròximes eixides mesclant directe i horari, amb retards i «segons el temps real, no passa». Cada línia amb el seu recorregut per sentit i l’horari de qualsevol dia.',
        en: 'Next departures mixing live data and timetables, with delays and “no longer running according to live data”. Each line with its route per direction and the timetable for any day.',
      },
    },
    {
      title: { es: 'Funciona sin conexión', val: 'Funciona sense connexió', en: 'Works offline' },
      text: {
        es: 'El horario de las 3 operadoras va dentro de la app (1,2 MB comprimido, unas 160 líneas y 2.400 paradas): sin cobertura sigue dando horarios y rutas.',
        val: "L'horari de les 3 operadores va dins de l'aplicació (1,2 MB comprimit, unes 160 línies i 2.400 parades): sense cobertura continua donant horaris i rutes.",
        en: 'The timetable of all 3 operators ships inside the app (1.2 MB compressed, about 160 lines and 2,400 stops): with no signal it still gives timetables and routes.',
      },
    },
    {
      title: { es: 'Datos al día y comprobados', val: 'Dades al dia i comprovades', en: 'Up-to-date, tested data' },
      text: {
        es: 'Una GitHub Action descarga cada día los GTFS y solo redespliega si cambian. Diez trayectos comparados con Google Maps dan el mismo tiempo o mejor.',
        val: 'Una GitHub Action descarrega cada dia els GTFS i només torna a desplegar si canvien. Deu trajectes comparats amb Google Maps donen el mateix temps o millor.',
        en: 'A GitHub Action downloads the GTFS feeds daily and only redeploys when they change. Ten trips compared with Google Maps give the same time or better.',
      },
    },
  ],

  screenshots: [
    pantalla('mapa', { es: 'Mapa con los vehículos en directo', val: 'Mapa amb els vehicles en directe', en: 'Map with live vehicles' }),
    pantalla('inicio', { es: 'Inicio con favoritos', val: 'Inici amb preferits', en: 'Home with favourites' }),
    pantalla('planificador', { es: 'Opciones de ruta', val: 'Opcions de ruta', en: 'Route options' }),
    pantalla('ruta', { es: 'Ruta paso a paso', val: 'Ruta pas a pas', en: 'Step-by-step route' }),
    pantalla('parada', { es: 'Parada de metro', val: 'Parada de metro', en: 'Metro stop' }),
    pantalla('parada-emt', { es: 'Parada de autobús', val: "Parada d'autobús", en: 'Bus stop' }),
    pantalla('linea', { es: 'Línea de metro', val: 'Línia de metro', en: 'Metro line' }),
    pantalla('avisos', { es: 'Avisos e incidencias', val: 'Avisos i incidències', en: 'Alerts and incidents' }),
  ],

  install: {
    steps: [
      {
        es: 'Se abre en el navegador: es pública y no hace falta cuenta.',
        val: "S'obri en el navegador: és pública i no cal compte.",
        en: 'Open it in the browser: it is public and needs no account.',
      },
      {
        es: 'En el iPhone: Safari → Compartir → «Añadir a pantalla de inicio».',
        val: "En l'iPhone: Safari → Compartir → «Afegir a la pantalla d'inici».",
        en: 'On the iPhone: Safari → Share → “Add to Home Screen”.',
      },
    ],
    note: {
      es: 'App no oficial: no está relacionada con EMT, Metrovalencia ni MetroBus. Las capturas son de la app real con datos en directo.',
      val: 'Aplicació no oficial: no està relacionada amb EMT, Metrovalencia ni MetroBus. Les captures són de l’aplicació real amb dades en directe.',
      en: 'Unofficial app, not affiliated with EMT, Metrovalencia or MetroBus. Screenshots are from the real app with live data.',
    },
    compat: [
      {
        label: { es: 'Web', val: 'Web', en: 'Web' },
        value: { es: 'Cualquier navegador; instalable como PWA', val: 'Qualsevol navegador; instal·lable com a PWA', en: 'Any browser; installable as a PWA' },
      },
      {
        label: { es: 'Servidor', val: 'Servidor', en: 'Server' },
        value: {
          es: 'Servidor propio con Cloudflare Tunnel, con un Worker de Cloudflare como respaldo',
          val: 'Servidor propi amb Cloudflare Tunnel, amb un Worker de Cloudflare com a còpia de seguretat',
          en: 'Own server through Cloudflare Tunnel, with a Cloudflare Worker as a fallback',
        },
      },
    ],
  },
}
