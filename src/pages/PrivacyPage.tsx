import type { Lang } from '../i18n/ui'
import { BackLink } from '../components/Layout'
import { useScrollTop } from '../hooks/useScrollTop'
import { useLang } from '../i18n/useLang'

const text: Record<Lang, { h: string; p: string }[]> = {
  es: [
    { h: 'Responsable', p: 'Sergio Cano Pomer, en Burjassot (Valencia). Puedes escribirme por cualquiera de los perfiles de la sección Contacto.' },
    { h: 'Qué datos recojo', p: 'Ninguno. No hay formularios, cuentas, publicidad, analítica ni cookies propias, por eso no verás un aviso de cookies.' },
    { h: 'Qué se guarda en tu navegador', p: 'El idioma, el tema claro u oscuro y el último saludo que has visto. No sale de tu dispositivo.' },
    { h: 'Servicios externos', p: 'La web está alojada en GitHub Pages. Al abrirla, tu navegador también pide imágenes a GitHub, Steam y Spotify, y la canción que escucho a un servicio mío que pasa por Cloudflare. Como en cualquier web, esos servicios reciben tu dirección IP. YouTube solo se carga si pulsas un vídeo, en su versión sin cookies de seguimiento.' },
    { h: 'Tus derechos', p: 'Puedes preguntarme por tus datos cuando quieras y reclamar ante la Agencia Española de Protección de Datos (aepd.es).' },
  ],
  val: [
    { h: 'Responsable', p: 'Sergio Cano Pomer, a Burjassot (València). Em pots escriure per qualsevol dels perfils de la secció Contacte.' },
    { h: 'Quines dades arreplegue', p: 'Cap. No hi ha formularis, comptes, publicitat, analítica ni galetes pròpies, per això no voràs un avís de galetes.' },
    { h: 'Què es guarda en el teu navegador', p: "L'idioma, el tema clar o fosc i l'última salutació que has vist. No ix del teu dispositiu." },
    { h: 'Serveis externs', p: 'La web està allotjada en GitHub Pages. En obrir-la, el teu navegador també demana imatges a GitHub, Steam i Spotify, i la cançó que escolte a un servei meu que passa per Cloudflare. Com en qualsevol web, eixos serveis reben la teua adreça IP. YouTube només es carrega si prems un vídeo, en la seua versió sense galetes de seguiment.' },
    { h: 'Els teus drets', p: 'Em pots preguntar per les teues dades quan vulgues i reclamar davant de l’Agència Espanyola de Protecció de Dades (aepd.es).' },
  ],
  en: [
    { h: 'Who is responsible', p: 'Sergio Cano Pomer, in Burjassot (Valencia, Spain). You can reach me through any of the profiles in the Contact section.' },
    { h: 'What data I collect', p: 'None. There are no forms, accounts, ads, analytics or first-party cookies, which is why you will not see a cookie banner.' },
    { h: 'What is stored in your browser', p: 'Your language, the light or dark theme and the last greeting you saw. It never leaves your device.' },
    { h: 'External services', p: 'This website is hosted on GitHub Pages. When you open it, your browser also requests images from GitHub, Steam and Spotify, and the song I am listening to from a service of mine that runs through Cloudflare. As on any website, those services receive your IP address. YouTube only loads if you press a video, in its version without tracking cookies.' },
    { h: 'Your rights', p: 'You can ask me about your data at any time and complain to the Spanish Data Protection Agency (aepd.es).' },
  ],
}

export function PrivacyPage() {
  const { lang, t } = useLang()
  useScrollTop()
  return (
    <article className="page">
      <BackLink to="">{t('nav.home')}</BackLink>
      <div className="manual">
        <h1>{t('privacy.title')}</h1>
        {text[lang].map(({ h, p }) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
      </div>
    </article>
  )
}
