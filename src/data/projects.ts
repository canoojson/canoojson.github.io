import type { Lang } from '../i18n/ui'
import { airpodsDetail } from './projects/airpods.ts'
import { asistenteDetail } from './projects/asistente.ts'
import { finanzasDetail } from './projects/finanzas.ts'
import { mouteDetail } from './projects/moute.ts'
import { reparaticDetail } from './projects/reparatic.ts'
import { webScoutsDetail } from './projects/webScouts.ts'

export type Localized = Record<Lang, string>

export interface Media {
  src: string
  width: number
  height: number
  caption: Localized
}

export interface Demo {
  src: string
  poster: string
  width: number
  height: number
  title: Localized
  text: Localized
}

/** Contenido de la ficha del proyecto; todo es opcional */
export interface ProjectDetail {
  /** vídeo de presentación en YouTube; poster local para no cargar nada de YouTube hasta pulsar */
  youtube?: { id: string; poster: string }
  license?: string
  demos?: Demo[]
  features?: { title: Localized; text: Localized }[]
  screenshots?: Media[]
  /** capturas en grupos con título (p. ej. una plataforma por grupo); se muestran después de screenshots */
  galleries?: { title: Localized; items: Media[] }[]
  options?: { title: Localized; items: { label: Localized; text: Localized }[] }
  commands?: { title: Localized; lines: { code: string; text: Localized }[] }
  /** command: una sola orden para copiar; steps: pasos numerados cuando la instalación no es un comando */
  install?: { command?: string; steps?: Localized[]; note: Localized; compat: { label: Localized; value: Localized }[] }
  manualUrl?: string
  /** manual publicado en el portfolio (src/manuals/<slug>.md), en /<idioma>/projects/<slug>/manual */
  manualPage?: boolean
}

export interface Project {
  slug: string
  name: string
  repo: string
  tech: string[]
  summary: Localized
  images: string[]
  /** 'contain' para iconos y logos que no deben recortarse */
  imageFit?: 'cover' | 'contain'
  /** repositorio privado: la ficha no enlaza al código ('personal': no es un proyecto comercial) */
  privateRepo?: boolean | 'personal'
  /** web pública del proyecto: la ficha muestra un botón para abrirla */
  url?: string
  /** es una web y no una app: el botón dice «Abrir la web» */
  isWebsite?: boolean
  detail?: ProjectDetail
}

const raw = (repo: string, branch: string, path: string) =>
  `https://raw.githubusercontent.com/canoojson/${repo}/${branch}/${encodeURI(path)}`

export const projects: Project[] = [
  {
    slug: 'finanzas',
    name: 'Finanzas',
    repo: 'finanzas',
    tech: ['TypeScript', 'Preact', 'Hono', 'Cloudflare Workers', 'D1', 'PWA', 'Swift', 'SwiftUI', 'SwiftData', 'WidgetKit'],
    summary: {
      es: 'Finanzas personales en la web (PWA) y en una app nativa para iPhone que se sincronizan: cuentas y tarjetas, recurrentes, financiaciones, presupuestos, ahorro y previsión del mes.',
      val: 'Finances personals en la web (PWA) i en una aplicació nativa per a iPhone que se sincronitzen: comptes i targetes, recurrents, finançaments, pressupostos, estalvi i previsió del mes.',
      en: 'Personal finance on the web (a PWA) and in a native iPhone app that stay in sync: accounts and cards, recurring payments, loans, budgets, savings and a monthly forecast.',
    },
    images: ['/projects/finanzas/portada.webp'],
    privateRepo: 'personal',
    detail: finanzasDetail,
  },
  {
    slug: 'moute',
    name: 'Mou-te',
    repo: 'moute',
    tech: ['TypeScript', 'Preact', 'MapLibre', 'Hono', 'GTFS', 'RAPTOR', 'Web Workers', 'PWA', 'Vitest'],
    summary: {
      es: 'El transporte público de València en una sola app: EMT, Metrovalencia y MetroBus con tiempo real, vehículos en el mapa, avisos y un planificador puerta a puerta que funciona sin conexión.',
      val: "El transport públic de València en una sola aplicació: EMT, Metrovalencia i MetroBus amb temps real, vehicles en el mapa, avisos i un planificador porta a porta que funciona sense connexió.",
      en: "València's public transport in one app: EMT, Metrovalencia and MetroBus with live times, vehicles on the map, alerts and a door-to-door planner that works offline.",
    },
    images: ['/projects/moute/portada.webp'],
    privateRepo: 'personal',
    url: 'https://moute.canoojson.dev',
    detail: mouteDetail,
  },
  {
    slug: 'asistente',
    name: 'Asistente',
    repo: 'Asistente',
    tech: ['Swift', 'SwiftUI', 'Foundation Models', 'MLX', 'Qwen3', 'SpeechAnalyzer', 'Pocket TTS', 'EventKit', 'MapKit'],
    summary: {
      es: 'Un asistente de voz para el Mac que sustituye a Siri y funciona en local: sale del notch, mantiene la conversación, maneja apps, música y agenda, y responde a preguntas leyendo antes las fuentes.',
      val: 'Un assistent de veu per al Mac que substituïx Siri i funciona en local: ix del notch, manté la conversa, maneja aplicacions, música i agenda, i respon a preguntes llegint abans les fonts.',
      en: 'A voice assistant for the Mac that replaces Siri and runs locally: it comes out of the notch, keeps up a conversation, controls apps, music and calendar, and reads its sources before answering questions.',
    },
    images: ['/projects/asistente/portada.webp'],
    detail: asistenteDetail,
  },
  {
    slug: 'airpods-linux',
    name: 'AirPods PopUp on Arch Linux',
    repo: 'airpodsPopUpOnArchLinux',
    tech: ['Python', 'BlueZ', 'BLE', 'D-Bus', 'PipeWire', 'Luau', 'Shell'],
    summary: {
      es: 'Los AirPods en Linux como en el iPhone: batería incluso con la caja cerrada, popup al abrir la caja, cancelación de ruido, ecualizador y el sonido del iPhone y del PC a la vez.',
      val: "Els AirPods en Linux com a l'iPhone: bateria fins i tot amb la caixa tancada, finestra emergent en obrir la caixa, cancel·lació de soroll, equalitzador i el so de l'iPhone i del PC alhora.",
      en: 'AirPods on Linux like on the iPhone: battery even with the case closed, a popup when the case opens, noise cancellation, an equalizer and iPhone and PC audio at once.',
    },
    images: ['/projects/airpods/youtube.webp'],
    detail: airpodsDetail,
  },
  {
    slug: 'reparatic',
    name: 'ReparaTIC',
    repo: 'ReparaTIC',
    tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Spring Boot', 'Java', 'MySQL', 'Docker'],
    summary: {
      es: 'App Android y API REST para gestionar incidencias informáticas en centros educativos.',
      val: 'Aplicació Android i API REST per a gestionar incidències informàtiques en centres educatius.',
      en: 'Android app and REST API to manage IT incidents in schools.',
    },
    images: ['/projects/reparatic/portada.webp'],
    privateRepo: true,
    detail: reparaticDetail,
  },
  {
    slug: 'web-scouts',
    name: 'Web Scouts Impeesa 243',
    repo: 'Web-Scouts',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQLite', 'Cloudflare Tunnel', 'LibreOffice'],
    summary: {
      es: 'La web del grupo scout Impeesa 243 de Burjassot: actividades y fotos que publica el propio grupo, cuentas con roles y un editor de fichas de actividad que genera el Word y el PDF.',
      val: "La web del grup scout Impeesa 243 de Burjassot: activitats i fotos que publica el mateix grup, comptes amb rols i un editor de fitxes d'activitat que genera el Word i el PDF.",
      en: 'The website of the Impeesa 243 scout group in Burjassot: activities and photos published by the group itself, role-based accounts and an activity sheet editor that generates Word and PDF files.',
    },
    images: ['/projects/web-scouts/portada.webp'],
    url: 'https://impeesa243.org',
    isWebsite: true,
    detail: webScoutsDetail,
  },
  {
    slug: 'administracion-baloncesto',
    name: 'Administración de Baloncesto',
    repo: 'Administracion-Baloncesto',
    tech: ['C#', 'WPF', '.NET 8', 'Entity Framework', 'MySQL'],
    summary: {
      es: 'App de escritorio para gestionar equipos de baloncesto y jugadores: fichas de jugador y plantillas.',
      val: "Aplicació d'escriptori per a gestionar equips de bàsquet i jugadors: fitxes de jugador i plantilles.",
      en: 'Desktop app to manage basketball teams and players: player profiles and team rosters.',
    },
    images: [raw('Administracion-Baloncesto', 'master', 'di.repaso.2024/Recursos/Imagenes/login.jpg')],
  },
  {
    slug: 'gestion-material-escolar',
    name: 'Gestión de Material Escolar',
    repo: 'Gestion-Material-Escolar',
    tech: ['C#', 'WPF', '.NET 6', 'Entity Framework', 'MySQL'],
    summary: {
      es: 'App de escritorio para controlar el material escolar de un centro.',
      val: "Aplicació d'escriptori per a controlar el material escolar d'un centre.",
      en: "Desktop app to keep track of a school's equipment.",
    },
    images: [raw('Gestion-Material-Escolar', 'master', 'di.proyecto.clase.2023/Resources/Imagenes/escudologin5.png')],
    imageFit: 'contain',
  },
]

export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug)
