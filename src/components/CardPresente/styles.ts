import styled, { css } from 'styled-components'
import { cores, fontes, type Tema } from '../../styles'

export const Topo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
`

export const Icone = styled.div`
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${cores.papel};
`

export const Categoria = styled.span`
  font-size: 13px;
  color: ${cores.tintaSuave};
`

export const Titulo = styled.h3`
  font-family: ${fontes.titulo};
  font-weight: 500;
  font-size: 21px;
  line-height: 1.2;
  color: ${cores.oliva};
`

export const Descricao = styled.p`
  font-size: 15px;
  color: ${cores.tintaSuave};
`

export const Rodape = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  margin-top: 6px;
  border-top: 1px solid ${cores.linha};
`

export const Preco = styled.span`
  font-family: ${fontes.titulo};
  font-size: 22px;
  white-space: nowrap;
  color: ${cores.douradoEscuro};
`

export const Card = styled.article<{ isActive: boolean; variant: Tema }>`
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  gap: 10px;
  padding: 26px 24px 22px;
  background: ${cores.marfim};
  border: 1px solid ${({ isActive }) => (isActive ? cores.dourado : cores.linha)};
  transition: border-color 0.25s, transform 0.25s;

  &:hover {
    transform: translateY(-3px);
    border-color: ${cores.dourado};
  }

  ${({ variant }) =>
    variant === 'dourado' &&
    css`
      background: ${cores.folha};
      border-color: ${cores.regua};

      ${Icone} {
        background: ${cores.nevoa};
      }

      ${Titulo} {
        color: ${cores.tostadoEscuro};
      }

      ${Rodape} {
        border-top-color: ${cores.regua};
      }
    `}
`
