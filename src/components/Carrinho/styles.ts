import styled, { css } from 'styled-components'
import { cores, fontes, type Tema } from '../../styles'

type Ativo = { isActive: boolean }

export const Overlay = styled.div<Ativo>`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: ${cores.veu};
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  pointer-events: ${({ isActive }) => (isActive ? 'auto' : 'none')};
  transition: opacity 0.3s;
`

export const Cabecalho = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px 18px 24px;
  background: ${cores.oliva};
  color: ${cores.marfim};
`

export const Titulo = styled.h2`
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: 26px;
`

export const Fechar = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: ${cores.douradoClaro};
  cursor: pointer;

  &:hover {
    background: ${cores.olivaMedio};
  }
`

export const Lista = styled.ul`
  flex: 1;
  overflow-y: auto;
  padding: 8px 24px;
`

export const Item = styled.li`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: 14px;
  padding: 18px 0;
  border-bottom: 1px solid ${cores.linha};
`

export const ItemIcone = styled.div`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${cores.papel};
`

export const ItemInfo = styled.div`
  display: grid;
  gap: 4px;
`

export const ItemNome = styled.p`
  font-weight: 500;
  line-height: 1.3;
`

export const ItemPreco = styled.p`
  font-family: ${fontes.titulo};
  color: ${cores.douradoEscuro};
`

export const Quantidade = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;

  button {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border: 1px solid ${cores.linha};
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
  }

  button:hover {
    border-color: ${cores.dourado};
  }

  span {
    min-width: 28px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
`

export const Remover = styled.button`
  border: none;
  background: none;
  font-size: 13px;
  color: ${cores.tintaSuave};
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
`

export const Resumo = styled.div`
  display: grid;
  gap: 16px;
  padding: 20px 24px 24px;
  border-top: 1px solid ${cores.linha};
  background: ${cores.papel};
`

export const Total = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;

  strong {
    font-family: ${fontes.titulo};
    font-weight: 500;
    font-size: 28px;
    color: ${cores.oliva};
  }
`

export const Vazio = styled.div`
  flex: 1;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 14px;
  padding: 32px;
  text-align: center;
  color: ${cores.tintaSuave};
`

export const Agradecimento = styled.p`
  font-family: ${fontes.script};
  font-size: 44px;
  line-height: 1.1;
  color: ${cores.oliva};
`

// Fica no fim do arquivo porque a versão dourada estiliza as partes internas.
export const Painel = styled.aside<Ativo & { variant: Tema }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 81;
  display: flex;
  flex-direction: column;
  width: min(420px, 100%);
  background: ${cores.marfim};
  box-shadow: -20px 0 50px ${cores.sombra};
  transform: translateX(${({ isActive }) => (isActive ? '0' : '100%')});
  visibility: ${({ isActive }) => (isActive ? 'visible' : 'hidden')};
  transition: transform 0.35s ease, visibility 0.35s;

  ${({ variant }) =>
    variant === 'dourado' &&
    css`
      background: ${cores.folha};

      ${Cabecalho} {
        background: ${cores.tostadoEscuro};
        color: ${cores.nevoa};
      }

      ${Fechar} {
        color: ${cores.sol};

        &:hover {
          background: ${cores.tostado};
        }
      }

      ${ItemIcone}, ${Resumo} {
        background: ${cores.nevoa};
      }

      ${Total} strong,
      ${Agradecimento} {
        color: ${cores.tostadoEscuro};
      }
    `}
`
