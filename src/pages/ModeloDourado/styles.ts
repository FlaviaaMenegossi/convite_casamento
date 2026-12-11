import styled, { keyframes } from 'styled-components'
import { breakpoints, cores, fontes } from '../../styles'

/* VOICE   ocasião, silenciosa e cinematográfica
   IDEA    o fim de tarde da sessão de fotos: névoa clara, sol baixo, grama dourada
   PICTURE o pôr do sol em tela cheia, com aproximação lenta e uma luz de filme passando
   COLOUR  névoa, carvão quente, âmbar do sol; anoitece em marrom tostado no final
   TYPE    Cormorant Garamond leve e itálico + Jost
   LAYOUT  igual à abertura: foto em tela cheia, véu escuro embaixo, nomes claros centralizados */

const aproximar = keyframes`
  from { transform: scale(1.14); }
  to { transform: scale(1); }
`

const vazar = keyframes`
  0% { opacity: 0; transform: translateX(-35%); }
  35% { opacity: 0.8; transform: translateX(-5%); }
  65% { opacity: 0.45; transform: translateX(10%); }
  100% { opacity: 0; transform: translateX(35%); }
`

const surgir = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: none; }
`

const focar = keyframes`
  from { opacity: 0; filter: blur(12px); letter-spacing: 0.5em; }
  to { opacity: 1; filter: blur(0); letter-spacing: 0.16em; }
`

const descer = keyframes`
  0% { transform: scaleY(0); transform-origin: top; }
  50% { transform: scaleY(1); transform-origin: top; }
  51% { transform: scaleY(1); transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
`

// Capa no mesmo estilo da abertura: foto inteira, véu escuro embaixo e texto claro centralizado.
export const Hero = styled.section`
  position: relative;
  display: grid;
  align-content: end;
  min-height: 100svh;
  padding-bottom: clamp(104px, 15vh, 160px);
  overflow: hidden;
  background: ${cores.carvao};

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, ${cores.noiteZero} 35%, ${cores.noite} 100%);
  }
`

export const HeroFoto = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 45%;
  animation: ${aproximar} 14s ease-out both;
`

// Luz de filme: uma onda de luz quente atravessa a foto a cada 12 s, como em filme analógico.
export const LuzDeFilme = styled.div`
  position: absolute;
  inset: -10% -20%;
  z-index: 1;
  background:
    radial-gradient(ellipse 45% 70% at 20% 40%, ${cores.sol} 0%, ${cores.ambarZero} 70%),
    radial-gradient(ellipse 30% 50% at 70% 20%, ${cores.ambar} 0%, ${cores.ambarZero} 70%);
  mix-blend-mode: soft-light;
  pointer-events: none;
  animation: ${vazar} 12s ease-in-out infinite;
`

export const HeroTexto = styled.div`
  position: relative;
  z-index: 3;
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 0 16px;
  text-align: center;
  color: ${cores.folha};
`

export const Vao = styled.p`
  font-size: 15px;
  letter-spacing: 0.06em;
  color: ${cores.nevoa};
  animation: ${surgir} 1.2s ease 0.3s both;
`

export const Nomes = styled.h1`
  font-family: ${fontes.titulo};
  font-weight: 400;
  text-transform: uppercase;
  font-size: clamp(30px, 6vw, 76px);
  line-height: 1.15;
  letter-spacing: 0.16em;

  > span {
    display: inline-block;
    animation: ${focar} 1.8s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }

  > span:first-child {
    animation-delay: 0.5s;
  }

  > span:last-child {
    animation-delay: 1.1s;
  }
`

export const E = styled.span`
  margin: 0 0.15em;
  font-family: ${fontes.script};
  text-transform: none;
  letter-spacing: 0;
  font-size: 1.4em;
  color: ${cores.sol};
  animation-delay: 0.8s !important;
`

export const DataHero = styled.p`
  font-family: ${fontes.cormorant};
  font-size: clamp(20px, 2.4vw, 28px);
  letter-spacing: 0.1em;
  color: ${cores.sol};
  animation: ${surgir} 1.2s ease 1.6s both;

  &::first-letter {
    text-transform: uppercase;
  }
`

export const Rolar = styled.a`
  position: absolute;
  z-index: 2;
  left: 50%;
  bottom: 28px;
  width: 1px;
  height: 56px;
  background: ${cores.bruma};
  opacity: 0.5;

  span {
    position: absolute;
    inset: 0;
    background: ${cores.folha};
    animation: ${descer} 2.4s ease-in-out infinite;
  }
`

export const Versiculo = styled.section`
  padding: clamp(72px, 10vw, 128px) 0;
  background: ${cores.nevoa};
  text-align: center;

  .container {
    display: grid;
    justify-items: center;
    gap: 22px;
    max-width: 900px;
  }
`

export const Citacao = styled.blockquote`
  font-family: ${fontes.cormorant};
  font-style: italic;
  font-weight: 300;
  font-size: clamp(28px, 4vw, 46px);
  line-height: 1.25;
  color: ${cores.carvao};
`

export const Referencia = styled.p`
  font-size: 15px;
  letter-spacing: 0.06em;
  color: ${cores.douradoEscuro};
`

export const Faixa = styled.section`
  position: relative;
  display: grid;
  align-items: end;
  min-height: clamp(460px, 78vh, 760px);
  overflow: hidden;
  color: ${cores.folha};

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, ${cores.noiteZero} 30%, ${cores.noite} 100%);
  }
`

export const FaixaFoto = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  transform: scale(1.2);
  will-change: transform;
`

export const FaixaConteudo = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: start;
  gap: 18px;
  padding-bottom: clamp(40px, 6vw, 72px) !important;
`

export const FaixaTitulo = styled.h2`
  font-family: ${fontes.titulo};
  font-weight: 400;
  text-transform: uppercase;
  font-size: clamp(26px, 3.6vw, 44px);
  letter-spacing: 0.12em;
  line-height: 1.1;
`

export const Contagem = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: clamp(20px, 4vw, 56px);

  div {
    display: grid;
  }

  strong {
    font-family: ${fontes.titulo};
    font-weight: 400;
    font-size: clamp(44px, 7vw, 84px);
    line-height: 1;
    font-variant-numeric: tabular-nums;
    color: ${cores.sol};
  }

  span {
    font-size: 14px;
    color: ${cores.nevoa};
  }
`

export const Locais = styled.section`
  padding: clamp(72px, 10vw, 128px) 0;
  background: ${cores.nevoa};
`

export const Titulo = styled.h2`
  font-family: ${fontes.titulo};
  font-weight: 400;
  text-transform: uppercase;
  font-size: clamp(26px, 3.6vw, 44px);
  line-height: 1.15;
  letter-spacing: 0.12em;
  color: ${cores.carvao};
`

// Emblema da igreja à esquerda, locais à direita.
export const LocaisLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(260px, 1fr) minmax(0, 1.3fr);
  align-items: center;
  gap: clamp(40px, 7vw, 110px);

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
`

export const Emblema = styled.div`
  display: grid;
  justify-items: center;
  gap: 18px;
  max-width: 340px;
  width: 100%;
  justify-self: center;

  @media (max-width: ${breakpoints.tablet}) {
    max-width: 250px;
  }
`

export const LocaisGrade = styled.div<{ isActive: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(28px, 5vw, 64px);
  margin-top: 40px;

  > * {
    opacity: ${({ isActive }) => (isActive ? 1 : 0)};
    transform: translateY(${({ isActive }) => (isActive ? '0' : '30px')});
    transition: opacity 1s ease, transform 1s ease;
  }

  > *:nth-child(2) {
    transition-delay: 0.25s;
  }

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const Local = styled.article`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: 24px;
  padding-top: 24px;
  border-top: 1px solid ${cores.kraftEscuro};

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
`

export const LocalHora = styled.p`
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: clamp(56px, 6vw, 76px);
  line-height: 0.9;
  color: ${cores.douradoEscuro};
`

export const LocalTipo = styled.p`
  font-size: 15px;
  color: ${cores.grafite};
`

export const LocalNome = styled.h3`
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: 22px;
  letter-spacing: 0.04em;
  line-height: 1.15;
  color: ${cores.carvao};
`

export const LocalEndereco = styled.p`
  margin-top: 4px;
  color: ${cores.grafite};
`

export const LinkMapa = styled.a`
  display: inline-block;
  margin-top: 12px;
  padding-bottom: 2px;
  border-bottom: 1px solid ${cores.dourado};
  font-weight: 500;
  color: ${cores.carvao};

  &:hover {
    color: ${cores.douradoEscuro};
  }
`

export const Traje = styled.p`
  margin-top: 48px;
  color: ${cores.grafite};

  strong {
    font-weight: 500;
    color: ${cores.carvao};
  }
`

// Atalhos: medalhões redondos para tocar (confirmar, locais, presentes).
const flutuar = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`

export const Atalhos = styled.section`
  padding: clamp(72px, 10vw, 128px) 0;
  background: ${cores.nevoa};
  text-align: center;
`

export const AtalhosSobre = styled.p`
  margin-bottom: 10px;
  font-size: 15px;
  letter-spacing: 0.06em;
  color: ${cores.douradoEscuro};
`

export const AtalhosTitulo = styled.h2`
  font-family: ${fontes.titulo};
  font-weight: 400;
  text-transform: uppercase;
  font-size: clamp(26px, 3.6vw, 44px);
  line-height: 1.15;
  letter-spacing: 0.14em;
  color: ${cores.tostadoEscuro};
`

export const Medalhas = styled.div<{ isActive: boolean }>`
  display: grid;
  grid-template-columns: repeat(4, 200px);
  justify-content: center;
  gap: clamp(8px, 3vw, 40px);
  margin-top: clamp(32px, 5vw, 56px);

  > a {
    opacity: ${({ isActive }) => (isActive ? 1 : 0)};
    translate: 0 ${({ isActive }) => (isActive ? '0' : '40px')};
    transition:
      opacity 0.9s ease calc(var(--i) * 0.15s),
      translate 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) calc(var(--i) * 0.15s);
  }

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: repeat(2, minmax(0, 180px));
  }
`

export const Disco = styled.span`
  position: absolute;
  left: 50%;
  top: 57%;
  display: grid;
  place-items: center;
  width: 56%;
  aspect-ratio: 1;
  translate: -50% -50%;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, ${cores.tostado} 0%, ${cores.tostadoEscuro} 75%);
  box-shadow:
    0 0 0 5px ${cores.nevoa},
    0 0 0 6px ${cores.dourado},
    0 16px 30px ${cores.sombra};
  animation: ${flutuar} 6s ease-in-out infinite;
  animation-delay: calc(var(--i) * -1.4s);
  transition: scale 0.4s ease;

  &::before {
    content: '';
    position: absolute;
    inset: -16px;
    border: 1px dashed ${cores.dourado};
    border-radius: 50%;
    transition: rotate 1.4s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
`

export const Medalha = styled.a`
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1;
  border-radius: 50%;

  > svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  text {
    font-family: ${fontes.titulo};
    font-size: 13px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    fill: ${cores.tostadoEscuro};
  }

  &:hover ${Disco} {
    scale: 1.06;
  }

  &:hover ${Disco}::before {
    rotate: 180deg;
  }

  &:focus-visible {
    outline: 2px solid ${cores.dourado};
    outline-offset: 4px;
  }
`

// Esperamos por você: foto do céu azul com a frase no alto, em letra cursiva.
export const Espera = styled.section`
  position: relative;
  display: grid;
  align-content: start;
  justify-items: center;
  min-height: clamp(520px, 92vh, 900px);
  padding-top: clamp(64px, 12vh, 130px);
  overflow: hidden;
  text-align: center;
  color: ${cores.folha};

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, ${cores.noite} 0%, ${cores.noiteZero} 45%);
    opacity: 0.55;
  }

  /* Tela larga: a frase vai para a esquerda, longe do casal */
  @media (orientation: landscape) {
    align-content: center;
    justify-items: start;
    padding: 0 0 12vh max(6vw, 16px);
    text-align: left;

    &::after {
      background: linear-gradient(90deg, ${cores.noite} 0%, ${cores.noiteZero} 55%);
    }
  }
`

export const EsperaFoto = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 96%;
  transform: scale(1.2);
  will-change: transform;
`

export const EsperaTexto = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: inherit;
  gap: 6px;
  padding: 0 16px;
`

// A frase se escreve da esquerda para a direita, como à mão.
export const EsperaFrase = styled.h2<{ isActive: boolean }>`
  padding: 0.15em 0.2em 0.3em;
  clip-path: ${({ isActive }) => (isActive ? 'inset(-10% -10% -10% 0)' : 'inset(0 100% 0 0)')};
  transition: clip-path 3s cubic-bezier(0.45, 0, 0.3, 1) 0.3s;
  font-family: ${fontes.script};
  font-weight: 400;
  font-size: clamp(56px, 9vw, 128px);
  line-height: 1;

  @media (orientation: landscape) {
    font-size: clamp(56px, 6vw, 104px);
  }
  text-shadow: 0 4px 30px ${cores.sombra};
`

export const EsperaData = styled.p<{ isActive: boolean }>`
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  translate: 0 ${({ isActive }) => (isActive ? '0' : '14px')};
  transition:
    opacity 1.2s ease 2.8s,
    translate 1.2s ease 2.8s;
  font-family: ${fontes.titulo};
  font-size: clamp(14px, 1.4vw, 18px);
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: ${cores.nevoa};
`
