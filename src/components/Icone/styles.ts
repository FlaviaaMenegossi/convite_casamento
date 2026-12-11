import styled from 'styled-components'
import { cores, type Cor } from '../../styles'

export const Svg = styled.svg<{ cor?: Cor }>`
  display: inline-block;
  flex-shrink: 0;
  fill: none;
  stroke: ${({ cor }) => (cor ? cores[cor] : 'currentColor')};
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
`
