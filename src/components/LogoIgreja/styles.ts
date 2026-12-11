import styled, { keyframes } from 'styled-components'
import { breakpoints, cores } from '../../styles'

const LINHAS = 32
const PASSO = 0.1 // segundos entre uma linha e a próxima
const DESENHO = 1.8 // duração do traço de cada linha
const FIM = LINHAS * PASSO + DESENHO // quando a fachada termina de se desenhar

// Atraso de cada linha: desenha de cima (torre) para baixo (grade).
const atrasos = Array.from(
  { length: LINHAS },
  (_, i) => `path:nth-of-type(${i + 1}) { transition-delay: ${(i * PASSO).toFixed(2)}s; }`
).join('\n')

// Brilho suave que "respira" depois que o desenho termina.
const respirar = keyframes`
  0%, 100% { filter: drop-shadow(0 0 0 transparent); }
  50% { filter: drop-shadow(0 0 5px ${cores.douradoClaro}); }
`

export const Svg = styled.svg<{ isActive: boolean; traco: string }>`
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;

  path {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    /* em unidades do desenho (viewBox de 348 de largura) */
    stroke-width: 1.2;
  }

  g:first-of-type path {
    stroke: ${({ traco }) => traco};
    stroke-dasharray: 1;
    stroke-dashoffset: ${({ isActive }) => (isActive ? 0 : 1)};
    /* ao sair da tela a fachada se apaga na hora, para redesenhar na volta */
    transition: ${({ isActive }) => (isActive ? `stroke-dashoffset ${DESENHO}s cubic-bezier(0.45, 0, 0.3, 1)` : 'none')};
  }

  g:first-of-type {
    ${({ isActive }) => (isActive ? atrasos : '')}
  }

  g:last-of-type {
    opacity: ${({ isActive }) => (isActive ? 1 : 0)};
    transition: opacity 0.8s ease ${({ isActive }) => (isActive ? `${FIM}s` : '0s')};
  }

  animation: ${respirar} 4s ease-in-out ${FIM}s infinite;
  animation-play-state: ${({ isActive }) => (isActive ? 'running' : 'paused')};

  @media (max-width: ${breakpoints.tablet}) {
    path {
      stroke-width: 1.6;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    g:first-of-type path {
      stroke-dashoffset: 0;
      transition: none;
    }

    g:last-of-type {
      display: none;
    }
  }
`

// Camada com as linhas que se desenham.
export const Linhas = styled.g``

// Mesmas linhas, pintadas por um reflexo de luz que desce pela fachada.
export const Reflexo = styled.g`
  path {
    stroke-width: 1.6;
  }
`
