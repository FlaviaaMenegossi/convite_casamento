import styled from 'styled-components'
import { breakpoints, cores, fontes } from '../../styles'

export const Container = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: ${cores.oliva};
  border-bottom: 1px solid ${cores.olivaMedio};
  color: ${cores.marfim};
`

export const Barra = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 64px;
`

export const Monograma = styled.a`
  font-family: ${fontes.script};
  font-size: 30px;
  line-height: 1;
  color: ${cores.douradoClaro};

  span {
    font-size: 22px;
    margin: 0 2px;
    color: ${cores.dourado};
  }
`

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: clamp(10px, 2.4vw, 28px);
  font-size: 15px;
`

export const Item = styled.a`
  color: ${cores.salviaClara};
  transition: color 0.2s;

  &:hover {
    color: ${cores.douradoClaro};
  }
`

export const ItemOculto = styled(Item)`
  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`

export const Carrinho = styled.button`
  position: relative;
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

export const Contador = styled.span`
  position: absolute;
  top: 4px;
  right: 2px;
  display: grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: ${cores.dourado};
  color: ${cores.olivaEscuro};
  font-size: 11px;
  font-weight: 500;
`

export const Confirmar = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  background: ${cores.dourado};
  color: ${cores.olivaEscuro};
  font-weight: 500;
  white-space: nowrap;
  transition: background 0.2s;

  &:hover {
    background: ${cores.douradoClaro};
  }

  @media (max-width: ${breakpoints.mobile}) {
    padding: 0 14px;
    font-size: 14px;
  }
`

// Versão Hora dourada: barra de névoa translúcida com texto café.
export const ContainerDourado = styled(Container)`
  background: ${cores.bruma};
  backdrop-filter: blur(10px);
  border-bottom-color: ${cores.regua};
  color: ${cores.tostadoEscuro};

  ${Monograma} {
    color: ${cores.douradoEscuro};

    span {
      color: ${cores.dourado};
    }
  }

  ${Item} {
    color: ${cores.grafite};

    &:hover {
      color: ${cores.douradoEscuro};
    }
  }

  ${Carrinho} {
    color: ${cores.tostadoEscuro};

    &:hover {
      background: ${cores.regua};
    }
  }

  ${Contador} {
    background: ${cores.sol};
    color: ${cores.tostadoEscuro};
  }

  ${Confirmar} {
    background: ${cores.tostadoEscuro};
    color: ${cores.nevoa};

    &:hover {
      background: ${cores.tostado};
    }
  }
`
