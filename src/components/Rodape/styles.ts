import styled from 'styled-components'
import { cores, fontes, type Cor } from '../../styles'

export const Container = styled.footer<{ background: Cor }>`
  background: ${({ background }) => cores[background]};
  color: ${cores.salviaClara};
  padding: clamp(56px, 8vw, 88px) 0 84px;
`

export const Conteudo = styled.div`
  display: grid;
  justify-items: center;
  gap: 8px;
  text-align: center;
`

export const Ramos = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 8px;
`

export const Frase = styled.p`
  font-family: ${fontes.cormorant};
  font-style: italic;
  font-size: clamp(24px, 3vw, 30px);
  color: ${cores.marfim};
`

export const Nomes = styled.p`
  font-family: ${fontes.titulo};
  font-weight: 400;
  text-transform: uppercase;
  font-size: clamp(26px, 4.4vw, 48px);
  letter-spacing: 0.16em;
  line-height: 1.3;
  color: ${cores.douradoClaro};
`

export const Data = styled.p`
  font-family: ${fontes.titulo};
  font-size: 20px;
  letter-spacing: 0.06em;
  color: ${cores.dourado};
`

export const Contato = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 22px;
  font-size: 15px;

  &:hover {
    color: ${cores.douradoClaro};
  }
`

export const Nota = styled.p`
  margin-top: 48px;
  padding-top: 20px;
  border-top: 1px solid ${cores.olivaMedio};
  text-align: center;
  font-size: 13px;
  color: ${cores.salvia};
`
