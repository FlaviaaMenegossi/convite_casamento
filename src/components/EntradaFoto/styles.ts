import styled, { css, keyframes } from 'styled-components'
import { breakpoints, cores, fontes } from '../../styles'

export type Tema = 'oliva' | 'nevoa' | 'carvao' | 'kraft'

type Ativo = { isActive: boolean }
type ComTema = { tema: Tema }

// Cores do papel do envelope em cada tema.
const temas = {
  oliva: { corpo: cores.oliva, aba: cores.olivaMedio, texto: cores.douradoClaro, suave: cores.salviaClara, linha: cores.linha },
  nevoa: { corpo: cores.nevoa, aba: cores.kraft, texto: cores.carvao, suave: cores.grafite, linha: cores.kraftEscuro },
  carvao: { corpo: cores.carvao, aba: cores.grafite, texto: cores.folha, suave: cores.regua, linha: cores.grafite },
  kraft: { corpo: cores.kraft, aba: cores.kraftEscuro, texto: cores.caneta, suave: cores.tintaSuave, linha: cores.kraftEscuro }
}

const pulsar = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 ${cores.ambar}, 0 6px 16px ${cores.sombra}; }
  50% { box-shadow: 0 0 0 16px ${cores.ambarZero}, 0 6px 16px ${cores.sombra}; }
`

// O lacre "respira" de leve, convidando ao toque.
// Usa a propriedade scale (e não transform) para não brigar com a transição de abertura.
const respirar = keyframes`
  0%, 100% { scale: 1; }
  50% { scale: 1.05; }
`

const surgir = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: none; }
`

// Na abertura natural, o tempo do selo afundar sob o dedo antes de a aba subir.
export const ESPERA_TOQUE = 1.6

// O selo afunda no toque e depois sobe junto com a ponta da aba, virando com ela.
const levantarSelo = keyframes`
  0% { top: var(--ponta); transform: translate(-50%, -50%) scale(1); filter: brightness(1); opacity: 1; }
  5% { top: var(--ponta); transform: translate(-50%, -50%) scale(0.9); filter: brightness(0.92); opacity: 1; }
  12% { top: var(--ponta); transform: translate(-50%, -50%) scale(1); filter: brightness(1.08); opacity: 1; }
  /* fica no lugar enquanto a luz sobe pelas bordas (a espera) e só então sobe com a aba */
  64% { top: var(--ponta); transform: translate(-50%, -50%) scale(1); filter: brightness(1.08); opacity: 1; }
  90% { opacity: 1; }
  100% {
    top: calc(var(--ponta) * -0.55);
    transform: translate(-50%, -50%) perspective(600px) rotateX(-160deg) scale(0.9);
    opacity: 0;
  }
`

// Halo de luz branca e suave que se acende em volta do selo no toque.
const acenderHalo = keyframes`
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.7); }
  20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  75% { opacity: 0.9; transform: translate(-50%, -50%) scale(1.06); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(1.2); }
`

// Pontos de luz subindo pelas bordas da aba, do selo até os cantos de cima.
const subirEsquerda = keyframes`
  0% { left: 50%; top: 100%; opacity: 0; }
  12% { opacity: var(--brilho, 1); }
  85% { opacity: var(--brilho, 1); }
  100% { left: 0%; top: 0%; opacity: 0; }
`

const subirDireita = keyframes`
  0% { left: 50%; top: 100%; opacity: 0; }
  12% { opacity: var(--brilho, 1); }
  85% { opacity: var(--brilho, 1); }
  100% { left: 100%; top: 0%; opacity: 0; }
`

export const Overlay = styled.div<Ativo & { comFotos?: boolean; espera?: number }>`
  /* altura da ponta da aba; com fotos a aba fica mais curta */
  --ponta: ${({ comFotos }) => (comFotos ? '40%' : '58%')};
  --espera: ${({ espera = 0 }) => espera}s;
  position: fixed;
  inset: 0;
  z-index: 100;
  overflow: hidden;
  background: ${cores.carvao};
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  transition: opacity 0.7s ease;

  @media (orientation: landscape) {
    --ponta: ${({ comFotos }) => (comFotos ? '50%' : '58%')};
  }
`

export const Foto = styled.img<Ativo & { posicao: string }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: ${({ posicao }) => posicao};
  transform: scale(${({ isActive }) => (isActive ? 1 : 1.18)});
  transition: transform 6s cubic-bezier(0.2, 0.7, 0.2, 1) 0.4s;
`

export const Veu = styled.div<Ativo>`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, ${cores.noiteZero} 35%, ${cores.noite} 100%);
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  transition: opacity 1s ease;
`

export const Revelado = styled.div<Ativo>`
  position: absolute;
  left: 0;
  right: 0;
  bottom: clamp(56px, 10vh, 110px);
  z-index: 2;
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 0 16px;
  text-align: center;
  color: ${cores.folha};
  visibility: ${({ isActive }) => (isActive ? 'visible' : 'hidden')};

  > * {
    ${({ isActive }) =>
      isActive &&
      css`
        animation: ${surgir} 1s ease both;
      `}
  }

  > *:nth-child(2) {
    animation-delay: 0.2s;
  }

  > *:nth-child(3) {
    animation-delay: 0.45s;
  }

  > *:nth-child(4) {
    animation-delay: 0.8s;
  }
`

export const Bencao = styled.p`
  font-size: 15px;
  letter-spacing: 0.06em;
  color: ${cores.nevoa};
`

export const Nomes = styled.h2`
  font-family: ${fontes.titulo};
  font-weight: 400;
  text-transform: uppercase;
  font-size: clamp(30px, 6vw, 76px);
  line-height: 1.15;
  letter-spacing: 0.16em;

  span {
    display: inline-block;
    margin: 0 0.15em;
    font-family: ${fontes.script};
    text-transform: none;
    letter-spacing: 0;
    font-size: 1.4em;
    color: ${cores.sol};
  }
`

export const Data = styled.p`
  font-family: ${fontes.cormorant};
  font-size: clamp(22px, 3vw, 30px);
  letter-spacing: 0.1em;
  color: ${cores.sol};
`

export const Entrar = styled.button`
  margin-top: 18px;
  min-height: 48px;
  padding: 0 30px;
  border: 1px solid ${cores.folha};
  border-radius: 999px;
  background: transparent;
  color: ${cores.folha};
  font-weight: 500;
  cursor: pointer;
  transition: background 0.25s, color 0.25s;

  &:hover {
    background: ${cores.folha};
    color: ${cores.carvao};
  }
`

// O envelope: o corpo cobre a tela com um recorte em V no topo; a aba triangular fecha esse V.
const PONTA = 'var(--ponta, 58%)'

export const Corpo = styled.div<Ativo & ComTema>`
  position: absolute;
  inset: 0;
  z-index: 3;
  display: grid;
  align-items: end;
  background-color: ${({ tema }) => temas[tema].corpo};
  background-image:
    repeating-linear-gradient(0deg, ${cores.tramaClara} 0 1px, transparent 1px 4px),
    repeating-linear-gradient(90deg, ${cores.tramaEscura} 0 1px, transparent 1px 5px),
    radial-gradient(ellipse at 50% 100%, ${cores.tramaClara}, transparent 70%);
  clip-path: polygon(0 0, 50% ${PONTA}, 100% 0, 100% 100%, 0 100%);
  transform: translateY(${({ isActive }) => (isActive ? '102%' : '0')});
  transition: transform 2.2s cubic-bezier(0.45, 0, 0.2, 1) calc(0.6s + var(--espera, 0s));
`

// Tratamento das fotos do envelope: cores naturais com um leve calor.
const tratamento = css`
  object-fit: cover;
  filter: saturate(1.06) contrast(1.03) sepia(0.06);
`

// Foto da aba: ocupa todo o triângulo.
export const FotoAba = styled.img<{ posicao: string }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  ${tratamento}
  object-position: ${({ posicao }) => posicao};

  /* tela deitada: a foto ocupa a largura toda; enquadra do alto da cabeça ao peito */
  @media (orientation: landscape) {
    object-position: 50% 38%;
  }
`

// Foto da parte de baixo: surge do papel logo abaixo dos nomes.
export const FotoCorpo = styled.img<{ posicao: string }>`
  /* distância entre a ponta da aba e o início da foto (espaço para selo e nomes) */
  --folga: 120px;
  position: absolute;
  left: 0;
  top: calc(${PONTA} + var(--folga));
  width: 100%;
  height: calc(100% - ${PONTA} - var(--folga));
  ${tratamento}
  object-position: ${({ posicao }) => posicao};
  mask-image: linear-gradient(180deg, transparent 0, black 22%);

  @media (max-width: ${breakpoints.mobile}) {
    --folga: 110px;
  }

  /* tela deitada: a faixa é baixa e larga, então mostra mais do alto da foto */
  @media (orientation: landscape) {
    --folga: 50px;
    object-position: 50% 40%;
    mask-image: linear-gradient(180deg, transparent 0, transparent 8%, black 28%);
  }
`

// Área da aba fechada (do topo até a ponta), onde a luz percorre as bordas.
export const Bordas = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  z-index: 5;
  height: ${PONTA};
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`

// Cada lado tem um ponto de luz e um rastro de pontos menores que vêm atrás.
export const Luz = styled.span<{ lado: 'esquerda' | 'direita'; rastro: number }>`
  position: absolute;
  width: ${({ rastro }) => Math.max(3, 9 - rastro * 0.6)}px;
  height: ${({ rastro }) => Math.max(3, 9 - rastro * 0.6)}px;
  border-radius: 50%;
  background: ${cores.folha};
  /* o primeiro ponto brilha mais; os de trás formam um rastro que vai sumindo */
  box-shadow:
    0 0 ${({ rastro }) => (rastro === 0 ? 8 : 5)}px ${({ rastro }) => (rastro === 0 ? 3 : 1)}px ${cores.folha},
    0 0 ${({ rastro }) => (rastro === 0 ? 20 : 12)}px ${({ rastro }) => (rastro === 0 ? 6 : 3)}px ${cores.ambar};
  --brilho: ${({ rastro }) => (1 - rastro / 12).toFixed(2)};
  transform: translate(-50%, -50%);
  opacity: 0;
  animation: ${({ lado }) => (lado === 'esquerda' ? subirEsquerda : subirDireita)} 1.5s cubic-bezier(0.45, 0, 0.35, 1)
    ${({ rastro }) => (0.15 + rastro * 0.02).toFixed(2)}s forwards;
`

export const Halo = styled.div<Ativo>`
  position: absolute;
  left: 50%;
  top: ${PONTA};
  z-index: 5;
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background: radial-gradient(circle, ${cores.folha} 0%, ${cores.folha} 34%, ${cores.bruma} 48%, ${cores.brumaZero} 70%);
  pointer-events: none;
  opacity: 0;
  ${({ isActive }) =>
    isActive &&
    css`
      animation: ${acenderHalo} 2.1s ease-out forwards;
    `}

  @media (max-width: ${breakpoints.mobile}) {
    width: 140px;
    height: 140px;
  }

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`

export const CorpoTexto = styled.div<ComTema & { compacto?: boolean }>`
  position: relative;
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 0 16px clamp(80px, 14vh, 140px);
  text-align: center;
  color: ${({ tema }) => temas[tema].suave};

  &[hidden] {
    display: none;
  }

  /* com fotos: só os nomes, pequenos, logo abaixo do selo */
  ${({ compacto }) =>
    compacto &&
    css`
      position: absolute;
      left: 0;
      right: 0;
      top: calc(${PONTA} + 56px);
      padding: 0 16px;

      p {
        font-size: clamp(15px, 1.6vw, 19px);
        letter-spacing: 0.24em;
      }

      @media (max-width: ${breakpoints.mobile}) {
        top: calc(${PONTA} + 50px);
      }
    `}
`

export const Para = styled.p`
  font-size: 15px;
  letter-spacing: 0.04em;
`

export const NomesEnvelope = styled.p<ComTema>`
  font-family: ${fontes.titulo};
  font-weight: 400;
  text-transform: uppercase;
  font-size: clamp(22px, 4vw, 40px);
  letter-spacing: 0.18em;
  line-height: 1.3;
  color: ${({ tema }) => temas[tema].texto};
`

export const Aba = styled.div<Ativo & ComTema>`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  z-index: 4;
  height: calc(${PONTA} + 2px);
  background-color: ${({ tema }) => temas[tema].aba};
  background-image:
    repeating-linear-gradient(0deg, ${cores.tramaClara} 0 1px, transparent 1px 4px),
    repeating-linear-gradient(90deg, ${cores.tramaEscura} 0 1px, transparent 1px 5px),
    linear-gradient(180deg, transparent 40%, ${cores.tramaEscura} 100%);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top center;
  transform: ${({ isActive }) => (isActive ? 'perspective(1200px) rotateX(-180deg) translateY(10%)' : 'none')};
  opacity: ${({ isActive }) => (isActive ? 0 : 1)};
  transition: transform 0.9s cubic-bezier(0.5, 0, 0.3, 1) var(--espera, 0s), opacity 0.3s linear calc(0.6s + var(--espera, 0s));

`

export const Borda = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  polyline {
    fill: none;
    stroke: ${cores.dourado};
    stroke-width: 3;
    vector-effect: non-scaling-stroke;
  }
`

export const Selo = styled.button<Ativo & ComTema & { lacre?: boolean; natural?: boolean }>`
  position: absolute;
  left: 50%;
  top: ${PONTA};
  z-index: 5;
  display: grid;
  place-items: center;
  width: 96px;
  height: 96px;
  border: none;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, ${cores.douradoClaro} 0%, ${cores.dourado} 45%, ${cores.douradoEscuro} 100%);
  cursor: pointer;
  transform: translate(-50%, -50%) scale(${({ isActive }) => (isActive ? 0.3 : 1)});
  opacity: ${({ isActive }) => (isActive ? 0 : 1)};
  /* ao tocar, o selo acende; some só depois da espera do brilho */
  filter: ${({ isActive }) => (isActive ? `brightness(1.45) drop-shadow(0 0 22px ${cores.sol})` : 'none')};
  transition: transform 0.4s ease var(--espera, 0s), opacity 0.4s ease var(--espera, 0s), filter 0.2s ease;
  animation: ${pulsar} 2.4s ease-in-out infinite;

  &::before {
    content: '';
    position: absolute;
    inset: 8px;
    border-radius: 50%;
    border: 1px dashed ${cores.douradoEscuro};
  }

  span {
    font-family: ${fontes.script};
    font-size: 34px;
    color: ${cores.olivaEscuro};
  }

  small {
    font-size: 22px;
    margin: 0 1px;
  }

  &:focus-visible {
    outline: 2px solid ${cores.folha};
    outline-offset: 6px;
  }

  @media (max-width: ${breakpoints.mobile}) {
    width: 80px;
    height: 80px;
  }

  /* lacre de cera: o desenho vem do SVG, sem fundo nem borda tracejada */
  ${({ lacre, isActive }) =>
    lacre &&
    css`
      width: 84px;
      height: 84px;
      padding: 0;
      background: none;
      animation: ${isActive ? 'none' : css`${respirar} 2.6s ease-in-out infinite`};

      &::before {
        display: none;
      }

      @media (max-width: ${breakpoints.mobile}) {
        width: 74px;
        height: 74px;
      }
    `}

  /* abertura natural: o selo não some no lugar, ele vai embora com a aba */
  ${({ natural, isActive }) =>
    natural &&
    isActive &&
    css`
      animation: ${levantarSelo} calc(var(--espera, 0s) + 0.9s) cubic-bezier(0.5, 0, 0.3, 1) forwards;
    `}
`

export const Dica = styled.p<Ativo & ComTema & { compacto?: boolean; lacre?: boolean }>`
  position: absolute;
  left: 0;
  right: 0;
  top: calc(${PONTA} + ${({ compacto, lacre }) => (lacre ? 62 : compacto ? 88 : 64)}px);
  z-index: 5;
  text-align: center;
  font-size: 14px;
  letter-spacing: 0.04em;
  color: ${({ tema }) => temas[tema].suave};
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  transition: opacity 0.3s;

  /* com o lacre: "ABRIR" em letras romanas espaçadas, como num convite impresso */
  ${({ lacre }) =>
    lacre &&
    css`
      font-family: ${fontes.titulo};
      font-size: 13px;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: ${cores.tostado};

      @media (max-width: ${breakpoints.mobile}) {
        top: calc(${PONTA} + 56px);
      }
    `}
`

export const Pular = styled.button<Ativo & ComTema>`
  position: absolute;
  right: 16px;
  top: 14px;
  z-index: 5;
  min-height: 44px;
  padding: 0 8px;
  border: none;
  background: none;
  font-size: 13px;
  color: ${({ tema }) => temas[tema].suave};
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  pointer-events: ${({ isActive }) => (isActive ? 'auto' : 'none')};
`
