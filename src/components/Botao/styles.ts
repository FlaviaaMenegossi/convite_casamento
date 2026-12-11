import styled, { css } from 'styled-components'
import { Link } from 'react-router-dom'
import { cores, fontes } from '../../styles'

export type Variante = 'dourado' | 'oliva' | 'contorno' | 'contornoClaro' | 'tostado' | 'contornoTostado'
export type Tamanho = 'sm' | 'md'

type Props = { variant: Variante; size: Tamanho }

const variantes = {
  dourado: css`
    background: ${cores.dourado};
    color: ${cores.olivaEscuro};
    border-color: ${cores.dourado};
    &:hover {
      background: ${cores.douradoClaro};
      border-color: ${cores.douradoClaro};
    }
  `,
  oliva: css`
    background: ${cores.oliva};
    color: ${cores.marfim};
    border-color: ${cores.oliva};
    &:hover {
      background: ${cores.olivaMedio};
      border-color: ${cores.olivaMedio};
    }
  `,
  contorno: css`
    background: transparent;
    color: ${cores.oliva};
    border-color: ${cores.oliva};
    &:hover {
      background: ${cores.oliva};
      color: ${cores.marfim};
    }
  `,
  tostado: css`
    background: ${cores.tostadoEscuro};
    color: ${cores.nevoa};
    border-color: ${cores.tostadoEscuro};
    &:hover {
      background: ${cores.tostado};
      border-color: ${cores.tostado};
    }
  `,
  contornoTostado: css`
    background: transparent;
    color: ${cores.tostadoEscuro};
    border-color: ${cores.tostadoEscuro};
    &:hover {
      background: ${cores.tostadoEscuro};
      color: ${cores.nevoa};
    }
  `,
  contornoClaro: css`
    background: transparent;
    color: ${cores.douradoClaro};
    border-color: ${cores.linha};
    &:hover {
      border-color: ${cores.douradoClaro};
      background: ${cores.olivaMedio};
    }
  `
}

const base = css<Props>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: ${({ size }) => (size === 'sm' ? '40px' : '48px')};
  padding: 0 ${({ size }) => (size === 'sm' ? '18px' : '28px')};
  border: 1px solid;
  border-radius: 999px;
  font-family: ${fontes.texto};
  font-size: ${({ size }) => (size === 'sm' ? '14px' : '15px')};
  font-weight: 500;
  letter-spacing: 0.02em;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.25s, color 0.25s, border-color 0.25s, transform 0.25s;

  ${({ variant }) => variantes[variant]}

  &:active {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 2px solid ${cores.douradoClaro};
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const naoRepassar = (prop: string) => prop !== 'variant' && prop !== 'size'

export const Botao = styled.button<Props>`
  ${base}
`

export const BotaoAncora = styled.a<Props>`
  ${base}
`

export const BotaoLink = styled(Link).withConfig({ shouldForwardProp: naoRepassar })<Props>`
  ${base}
`
