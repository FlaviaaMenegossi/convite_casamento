import { createGlobalStyle } from 'styled-components'

/* VOICE   ocasião: delicado, formal, silencioso
   IDEA    um conjunto de papelaria de casamento: envelope oliva, cartão marfim com
           impressão dourada, selo de cera e ramos de oliveira
   PICTURE o próprio cartão-convite, emoldurado por ramos de oliveira desenhados
   COLOUR  fundo oliva profundo, papel marfim, dourado champanhe como destaque, sálvia de apoio
   TYPE    Pinyon Script (nomes) + Bodoni Moda (títulos e números) + Jost (texto)
   LAYOUT  notebook: cartão central entre dois ramos grandes; celular: cartão em largura total */

export const cores = {
  oliva: '#2B3520',
  olivaEscuro: '#1E261A',
  olivaMedio: '#45522F',
  salvia: '#A7B08A',
  salviaClara: '#DDE1CC',
  dourado: '#C9A45C',
  douradoClaro: '#E6CF97',
  douradoEscuro: '#8F6E2E',
  // Mapa de relevo do lacre (claro = mais alto); não aparecem como cor na tela
  relevoTopo: '#FFFFFF',
  relevoBeira: '#C8C8C8',
  relevoFundo: '#A6A6A6',
  relevoBase: '#5A5A5A',
  marfim: '#FBF8F1',
  papel: '#F3EDE0',
  tinta: '#23281C',
  tintaSuave: '#5B6150',
  branco: '#FFFFFF',
  sombra: 'rgba(16, 22, 10, 0.32)',
  veu: 'rgba(20, 26, 14, 0.72)',
  linha: 'rgba(201, 164, 92, 0.45)',

  // Hora dourada
  nevoa: '#F7F3EC',
  sol: '#F2C879',
  ambar: 'rgba(242, 200, 121, 0.55)',
  ambarZero: 'rgba(242, 200, 121, 0)',
  tostado: '#3B2F22',
  tostadoEscuro: '#2A2118',
  bruma: 'rgba(247, 243, 236, 0.85)',
  brumaZero: 'rgba(247, 243, 236, 0)',
  noite: 'rgba(20, 16, 10, 0.7)',
  noiteZero: 'rgba(20, 16, 10, 0)',

  // Tons neutros
  carvao: '#161513',
  grafite: '#55524C',
  folha: '#FFFFFF',
  regua: '#D9D5CD',

  // Papel kraft
  kraft: '#EADFCB',
  kraftEscuro: '#D6C6A6',
  caneta: '#2E3A5C',

  // Textura de papel do envelope
  tramaClara: 'rgba(255, 255, 255, 0.045)',
  tramaEscura: 'rgba(0, 0, 0, 0.06)'
}

// Tema visual dos componentes: oliva ou dourado (o convite usa o dourado)
export type Tema = 'oliva' | 'dourado'

export const breakpoints = {
  mobile: '600px',
  tablet: '900px',
  desktop: '1240px'
}

export const fontes = {
  script: "'Pinyon Script', 'Great Vibes', cursive",
  // Romana em caixa alta: nomes, títulos, datas e números
  titulo: "'Cinzel', 'Trajan Pro', Georgia, serif",
  texto: "'Jost', 'Helvetica Neue', Arial, sans-serif",
  cormorant: "'Cormorant Garamond', Garamond, Georgia, serif",
  revista: "'Cinzel', 'Trajan Pro', Georgia, serif",
  mao: "'Caveat', 'Segoe Print', cursive"
}

export type Cor = keyof typeof cores

export const GlobalCss = createGlobalStyle`
  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    list-style: none;
    min-width: 0;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 72px;
  }

  body {
    background: ${cores.marfim};
    color: ${cores.tinta};
    font: 400 17px/1.6 ${fontes.texto};
    overflow-x: clip;
    -webkit-font-smoothing: antialiased;
  }

  img {
    display: block;
    max-width: 100%;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }

  .container {
    width: 100%;
    max-width: ${breakpoints.desktop};
    margin: 0 auto;
    padding: 0 max(5vw, 16px);
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }
`
