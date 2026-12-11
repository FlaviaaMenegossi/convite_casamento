import styled from 'styled-components'
import { cores, fontes } from '../../styles'

export const Svg = styled.svg`
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 6px 10px ${cores.sombra});
`

export const Monograma = styled.text`
  font-family: ${fontes.titulo};
  font-size: 30px;
  font-weight: 500;
  text-anchor: middle;
`

export const Curva = styled.text`
  font-family: ${fontes.titulo};
  font-size: 6.4px;
  font-weight: 600;
  letter-spacing: 1.1px;
  text-anchor: middle;
  text-transform: uppercase;
`
