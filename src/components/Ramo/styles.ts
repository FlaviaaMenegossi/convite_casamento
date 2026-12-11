import styled from 'styled-components'
import { cores, type Cor } from '../../styles'

type SvgProps = {
  cor: Cor
  width: string
  espelhar: boolean
  rotacao: number
  opacidade: number
}

export const Svg = styled.svg<SvgProps>`
  display: block;
  width: ${({ width }) => width};
  height: auto;
  color: ${({ cor }) => cores[cor]};
  stroke: currentColor;
  opacity: ${({ opacidade }) => opacidade};
  transform: rotate(${({ rotacao }) => rotacao}deg) scaleX(${({ espelhar }) => (espelhar ? -1 : 1)});
  pointer-events: none;

  .vazada {
    fill: none;
  }

  .cheia {
    fill: currentColor;
    fill-opacity: 0.22;
  }

  .azeitona {
    fill: currentColor;
    fill-opacity: 0.75;
    stroke: none;
  }
`
