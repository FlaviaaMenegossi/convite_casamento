import styled, { css, keyframes } from 'styled-components'
import { breakpoints, cores, fontes, type Tema } from '../../styles'

type Variante = { variant: Tema }

const brilho = keyframes`
  from { opacity: 0.5; }
  to { opacity: 1; }
`

const aproximar = keyframes`
  from { transform: scale(1.1); }
  to { transform: scale(1); }
`

export const Banner = styled.section<Variante>`
  position: relative;
  overflow: hidden;
  padding: clamp(56px, 8vw, 96px) 0;
  background: radial-gradient(ellipse at 30% 50%, ${cores.olivaMedio} 0%, ${cores.oliva} 70%);
  color: ${cores.marfim};

  ${({ variant }) =>
    variant === 'dourado' &&
    css`
      display: grid;
      align-content: center;
      min-height: min(82svh, 58vw);
      padding: clamp(80px, 12vw, 150px) 0;
      background: ${cores.nevoa};
      color: ${cores.tostadoEscuro};

      &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, ${cores.bruma} 0%, ${cores.bruma} 30%, ${cores.brumaZero} 70%);
      }

      .container {
        position: relative;
        z-index: 1;
        max-width: min(760px, 56vw);
        margin: 0 0 0 max(6vw, 16px);
        padding: 0;
      }

      h1 {
        font-size: clamp(40px, 4.4vw, 64px);
        white-space: nowrap;
      }

      p {
        max-width: 32em;
      }

      @media (max-width: ${breakpoints.tablet}) {
        .container {
          max-width: none;
          margin: 0;
          padding: 0 max(5vw, 16px);
        }

        h1 {
          white-space: normal;
        }
      }

      @media (max-width: ${breakpoints.tablet}) {
        &::after {
          background: linear-gradient(180deg, ${cores.bruma} 0%, ${cores.bruma} 55%, ${cores.brumaZero} 100%);
        }
      }
    `}
`

export const BannerFoto = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 15%;
  animation: ${aproximar} 10s ease-out both;
`

export const Sobre = styled.p`
  position: relative;
  margin-bottom: 14px;
  font-family: ${fontes.cormorant};
  font-style: italic;
  font-size: clamp(19px, 2vw, 22px);
  color: ${cores.douradoEscuro};
`

export const RamoBanner = styled.div`
  position: absolute;
  right: -40px;
  top: 50%;
  width: clamp(260px, 34vw, 480px);
  transform: translateY(-50%);
  opacity: 0.85;

  @media (max-width: ${breakpoints.tablet}) {
    opacity: 0.3;
  }
`

export const Titulo = styled.h1`
  position: relative;
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: clamp(40px, 6vw, 64px);
  line-height: 1.05;
  letter-spacing: 0.08em;
`

export const Texto = styled.p<Variante>`
  position: relative;
  max-width: 32em;
  margin-top: 16px;
  color: ${({ variant }) => (variant === 'dourado' ? cores.grafite : cores.salviaClara)};
`

export const Conteudo = styled.section<Variante>`
  background: ${({ variant }) => (variant === 'dourado' ? cores.nevoa : cores.papel)};
  padding: 40px 0 clamp(64px, 9vw, 112px);
`

export const Filtros = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
`

export const Filtro = styled.button<{ isActive: boolean } & Variante>`
  min-height: 44px;
  padding: 0 20px;
  border: 1px solid ${({ isActive }) => (isActive ? cores.oliva : cores.linha)};
  border-radius: 999px;
  background: ${({ isActive }) => (isActive ? cores.oliva : cores.marfim)};
  color: ${({ isActive }) => (isActive ? cores.marfim : cores.tinta)};
  cursor: pointer;
  transition: background 0.2s, color 0.2s;

  &:hover {
    border-color: ${cores.oliva};
  }

  ${({ variant, isActive }) =>
    variant === 'dourado' &&
    css`
      border-color: ${isActive ? cores.tostadoEscuro : cores.regua};
      background: ${isActive ? cores.tostadoEscuro : cores.folha};
      color: ${isActive ? cores.nevoa : cores.tostadoEscuro};

      &:hover {
        border-color: ${cores.tostadoEscuro};
      }
    `}
`

export const Grade = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));
  gap: 20px;
`

export const Esqueleto = styled.div<Variante>`
  min-height: 280px;
  background: ${({ variant }) => (variant === 'dourado' ? cores.folha : cores.marfim)};
  animation: ${brilho} 0.9s ease-in-out infinite alternate;
`

export const Mensagem = styled.p`
  margin-bottom: 20px;
  color: ${cores.douradoEscuro};
`
