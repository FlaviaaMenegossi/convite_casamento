import styled, { css, keyframes } from 'styled-components'
import { cores, type Cor } from '../../styles'

export type TipoParticula = 'folhas' | 'petalas' | 'brilhos'

const cair = keyframes`
  from { transform: translateY(-12vh); }
  to { transform: translateY(112vh); }
`

const balancar = keyframes`
  0%, 100% { transform: translateX(calc(var(--deriva) * -1)) rotate(0deg); }
  50% { transform: translateX(var(--deriva)) rotate(var(--giro)); }
`

const subir = keyframes`
  0% { transform: translateY(0); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateY(-26vh); opacity: 0; }
`

const piscar = keyframes`
  0%, 100% { opacity: calc(var(--opacidade) * 0.3); transform: scale(0.6) rotate(0deg); }
  50% { opacity: var(--opacidade); transform: scale(1) rotate(45deg); }
`

export const Camada = styled.div<{ zIndex: number }>`
  position: absolute;
  inset: 0;
  z-index: ${({ zIndex }) => zIndex};
  overflow: hidden;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`

export const Particula = styled.span<{ tipo: TipoParticula }>`
  position: absolute;
  top: 0;
  display: block;
  animation-name: ${({ tipo }) => (tipo === 'brilhos' ? subir : cair)};
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
`

export const Balanco = styled.span<{ tipo: TipoParticula; cor: Cor }>`
  display: block;
  opacity: var(--opacidade);
  animation-name: ${({ tipo }) => (tipo === 'brilhos' ? piscar : balancar)};
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;

  svg {
    display: block;
    width: 100%;
    height: 100%;
    fill: ${({ cor }) => cores[cor]};
  }

  ${({ tipo, cor }) =>
    tipo === 'petalas' &&
    css`
      border-radius: 120% 0 120% 0;
      background: linear-gradient(135deg, ${cores.folha} 0%, ${cores[cor]} 100%);
      filter: drop-shadow(0 1px 2px ${cores.sombra});
    `}

  ${({ tipo, cor }) =>
    tipo === 'brilhos' &&
    css`
      border-radius: 50%;
      background: radial-gradient(circle, ${cores.folha} 0%, ${cores[cor]} 45%, transparent 70%);
      box-shadow: 0 0 10px 2px ${cores.ambar};

      &:has(svg) {
        background: none;
        box-shadow: none;
      }
    `}
`
