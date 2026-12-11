import styled from 'styled-components'

export type Efeito = 'subir' | 'focar' | 'cortina' | 'zoom' | 'esquerda' | 'direita'

const escondido: Record<Efeito, string> = {
  subir: 'opacity: 0; transform: translateY(48px);',
  focar: 'opacity: 0; filter: blur(12px); transform: scale(1.04);',
  cortina: 'clip-path: inset(0 0 100% 0); transform: translateY(24px);',
  zoom: 'opacity: 0; transform: scale(0.9);',
  esquerda: 'opacity: 0; transform: translateX(-64px);',
  direita: 'opacity: 0; transform: translateX(64px);'
}

type Props = {
  efeito: Efeito
  isActive: boolean
  atraso: number
  duracao: number
}

export const Caixa = styled.div<Props>`
  transition-property: opacity, transform, filter, clip-path;
  transition-duration: ${({ duracao }) => duracao}s;
  transition-timing-function: cubic-bezier(0.2, 0.7, 0.2, 1);
  transition-delay: ${({ atraso }) => atraso}s;

  /* a cortina abre com margem para não cortar sombras e molduras */
  ${({ isActive, efeito }) => (isActive ? (efeito === 'cortina' ? 'clip-path: inset(-15%);' : '') : escondido[efeito])}
`
