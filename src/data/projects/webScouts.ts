import type { Media, ProjectDetail } from '../projects.ts'

const dir = '/projects/web-scouts'

// Capturas de la web real en local, con cuentas de ejemplo e ilustraciones en lugar de las fotos del grupo (salen menores)
const captura = (width: number, height: number) => (nombre: string, caption: Media['caption']): Media => ({
  src: `${dir}/${nombre}.webp`,
  width,
  height,
  caption,
})
const escritorio = captura(1440, 900)
const movil = captura(390, 844)

export const webScoutsDetail: ProjectDetail = {
  features: [
    {
      title: { es: 'Fichas de actividad', val: "Fitxes d'activitat", en: 'Activity sheets' },
      text: {
        es: 'Un editor para que los monitores preparen sus actividades: objetivos del Programa Educativo, riesgos y medidas de las 126 actividades del catálogo Kotick y vista previa al momento. Se descarga en Word o PDF con la plantilla del grupo.',
        val: "Un editor perquè els monitors preparen les seues activitats: objectius del Programa Educatiu, riscos i mesures de les 126 activitats del catàleg Kotick i vista prèvia a l'instant. Es descarrega en Word o PDF amb la plantilla del grup.",
        en: "An editor for leaders to prepare their activities: goals from the Educational Programme, risks and safety measures for the 126 activities in the Kotick catalogue, and an instant preview. It downloads as Word or PDF using the group's template.",
      },
    },
    {
      title: { es: 'Se publica en la propia página', val: 'Es publica en la mateixa pàgina', en: 'Publishing on the page itself' },
      text: {
        es: 'La comisión de redes crea y edita las actividades con sus fotos donde se ven, sin panel aparte. Cada publicación puede ser pública o solo para miembros, y sus fotos también.',
        val: 'La comissió de xarxes crea i edita les activitats amb les seues fotos on es veuen, sense panell a banda. Cada publicació pot ser pública o només per a membres, i les seues fotos també.',
        en: 'The social media team creates and edits activities and their photos right where they appear, with no separate admin panel. Each post can be public or members-only, and so are its photos.',
      },
    },
    {
      title: { es: 'Galería con modo presentación', val: 'Galeria amb mode presentació', en: 'Gallery with slideshow mode' },
      text: {
        es: 'Todas las fotos de las actividades en una cuadrícula, y un pase a pantalla completa que avanza solo, carga más fotos sobre la marcha y evita que se apague la pantalla.',
        val: "Totes les fotos de les activitats en una quadrícula, i una presentació a pantalla completa que avança sola, carrega més fotos sobre la marxa i evita que s'apague la pantalla.",
        en: 'Every activity photo in a grid, plus a full-screen slideshow that advances on its own, loads more photos as it goes and keeps the screen awake.',
      },
    },
    {
      title: { es: 'Cuentas con rol y sección', val: 'Comptes amb rol i secció', en: 'Accounts with roles and sections' },
      text: {
        es: 'Scouter, redes y administrador. La sección de cada persona decide qué fichas ve. Contraseñas cifradas con scrypt, freno a los intentos de acceso y enlaces de un solo uso para restablecerlas por correo.',
        val: "Scouter, xarxes i administrador. La secció de cada persona decidix quines fitxes veu. Contrasenyes xifrades amb scrypt, fre als intents d'accés i enllaços d'un sol ús per a restablir-les per correu.",
        en: 'Leader, social media and administrator. Each person’s section decides which sheets they see. Passwords hashed with scrypt, login rate limiting and single-use email links to reset them.',
      },
    },
    {
      title: { es: 'Contacto y avisos de errores', val: "Contacte i avisos d'errors", en: 'Contact and bug reports' },
      text: {
        es: 'El formulario pide unos datos u otros según el motivo y llega al correo del grupo. En todas las páginas hay un botón «¿Algo no funciona?» que me avisa y crea la tarea en mi kanban.',
        val: 'El formulari demana unes dades o altres segons el motiu i arriba al correu del grup. En totes les pàgines hi ha un botó «¿Algo no funciona?» que m’avisa i crea la tasca en el meu kanban.',
        en: 'The form asks for different details depending on the reason and reaches the group’s inbox. Every page has a “Something not working?” button that alerts me and creates a task on my kanban board.',
      },
    },
    {
      title: { es: 'Accesible y con modo oscuro', val: 'Accessible i amb mode fosc', en: 'Accessible, with dark mode' },
      text: {
        es: 'Se maneja entera con el teclado, con salto al contenido y menús que entiende el lector de pantalla. El carrusel se puede pausar y respeta a quien pide menos movimiento.',
        val: 'Es maneja sencera amb el teclat, amb salt al contingut i menús que entén el lector de pantalla. El carrusel es pot pausar i respecta qui demana menys moviment.',
        en: 'Fully usable with the keyboard, with a skip link and menus that screen readers understand. The carousel can be paused and respects reduced-motion preferences.',
      },
    },
  ],

  galleries: [
    {
      title: { es: 'Escritorio', val: 'Escriptori', en: 'Desktop' },
      items: [
        escritorio('ficha-riesgos', { es: 'Ficha: riesgos y medidas', val: 'Fitxa: riscos i mesures', en: 'Sheet: risks and measures' }),
        escritorio('ficha-programa', { es: 'Ficha: plan educativo', val: 'Fitxa: pla educatiu', en: 'Sheet: educational plan' }),
        escritorio('galeria', { es: 'Galería', val: 'Galeria', en: 'Gallery' }),
        escritorio('usuarios', { es: 'Gestión de usuarios', val: "Gestió d'usuaris", en: 'User management' }),
      ],
    },
    {
      title: { es: 'Móvil', val: 'Mòbil', en: 'Mobile' },
      items: [
        movil('movil-inicio', { es: 'Inicio', val: 'Inici', en: 'Home' }),
        movil('movil-actividades', { es: 'Actividades', val: 'Activitats', en: 'Activities' }),
        movil('movil-contacto', { es: 'Contacto según el motivo', val: 'Contacte segons el motiu', en: 'Contact by reason' }),
        movil('movil-oscuro', { es: 'Modo oscuro', val: 'Mode fosc', en: 'Dark mode' }),
      ],
    },
  ],

  install: {
    note: {
      es: 'Es pública y se abre en el navegador; solo hace falta cuenta para ver el contenido de miembros. En las capturas, las fotos del grupo se han cambiado por ilustraciones y las cuentas son de ejemplo.',
      val: "És pública i s'obri en el navegador; només cal compte per a veure el contingut de membres. En les captures, les fotos del grup s'han canviat per il·lustracions i els comptes són d'exemple.",
      en: 'It is public and opens in the browser; an account is only needed for members’ content. In the screenshots, the group’s photos have been replaced with illustrations and the accounts are examples.',
    },
    compat: [
      {
        label: { es: 'Web', val: 'Web', en: 'Web' },
        value: { es: 'HTML, CSS y JavaScript, sin framework', val: 'HTML, CSS i JavaScript, sense framework', en: 'HTML, CSS and JavaScript, no framework' },
      },
      {
        label: { es: 'API', val: 'API', en: 'API' },
        value: { es: 'Node.js y SQLite, sin dependencias', val: 'Node.js i SQLite, sense dependències', en: 'Node.js and SQLite, no dependencies' },
      },
      {
        label: { es: 'Servidor', val: 'Servidor', en: 'Server' },
        value: { es: 'Servidor propio con Cloudflare Tunnel', val: 'Servidor propi amb Cloudflare Tunnel', en: 'Own server through Cloudflare Tunnel' },
      },
    ],
  },
}
