// Juegos favoritos: portadas y fichas de la tienda de Steam
const header = (appId: number) => `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg`

// arte de la biblioteca de Steam: sin el título encima
const hero = (appId: number) => `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/library_hero.jpg`
// logotipo original del juego, con fondo transparente
const logo = (appId: number) => `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/logo.png`

export interface Game {
  name: string
  appId: number
  image: string
}

/** Dos juegos en una sola miniatura partida en diagonal: cada mitad abre el suyo */
export interface GamePair {
  /** focus: qué parte de la imagen se ve en su mitad (object-position) */
  pair: [GameHalf, GameHalf]
}

export interface GameHalf extends Game {
  logo: string
  focus: string
}

export const games: (Game | GamePair)[] = [
  { name: 'Death Stranding', appId: 1850570, image: header(1850570) },
  {
    name: 'Death Stranding 2: On the Beach',
    appId: 3280350,
    // juego reciente: Steam lo sirve desde otra ruta
    image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3280350/6270c77b0729e2df0a17d660286eeddfd9169386/header.jpg',
  },
  { name: 'Subnautica', appId: 264710, image: header(264710) },
  {
    pair: [
      { name: 'Hollow Knight', appId: 367520, image: hero(367520), logo: logo(367520), focus: '45%' },
      { name: 'Hollow Knight: Silksong', appId: 1030300, image: hero(1030300), logo: logo(1030300), focus: '65%' },
    ],
  },
  { name: 'Euro Truck Simulator 2', appId: 227300, image: header(227300) },
  // montaje propio: captura oficial de Johnny Silverhand (Phantom Liberty) con el logotipo del juego
  { name: 'Cyberpunk 2077', appId: 1091500, image: '/games/cyberpunk.webp' },
]

export const steamStore = (appId: number) => `https://store.steampowered.com/app/${appId}/`
