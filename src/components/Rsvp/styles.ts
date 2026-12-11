import styled, { keyframes } from 'styled-components'
import { breakpoints, cores, fontes, type Cor } from '../../styles'

export const Container = styled.section<{ background: Cor }>`
  position: relative;
  overflow: hidden;
  background: ${({ background }) => cores[background]};
  color: ${cores.marfim};
  padding: clamp(64px, 9vw, 120px) 0;
`

export const RamoFundo = styled.div`
  position: absolute;
  left: -80px;
  bottom: -60px;
  width: clamp(320px, 40vw, 600px);
  opacity: 0.8;

  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`

export const Grade = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(36px, 6vw, 88px);

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const Texto = styled.div`
  display: grid;
  gap: 16px;
  align-self: start;
  padding-top: 12px;
`

export const Titulo = styled.h2`
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: clamp(36px, 5vw, 52px);
  line-height: 1.05;
  letter-spacing: 0.08em;
`

export const Descricao = styled.p`
  max-width: 30em;
  color: ${cores.salviaClara};
`

export const Telefone = styled.a`
  color: ${cores.douradoClaro};
  white-space: nowrap;
  text-decoration: underline;
  text-underline-offset: 3px;
`

export const Cartao = styled.div`
  padding: clamp(28px, 4vw, 44px);
  background: ${cores.marfim};
  color: ${cores.tinta};
  box-shadow: inset 0 0 0 1px ${cores.linha}, inset 0 0 0 9px ${cores.marfim}, inset 0 0 0 10px ${cores.linha};
`

export const Form = styled.form`
  display: grid;
  gap: 18px;

  button[type='submit'] {
    justify-self: start;
  }
`

export const Campo = styled.div`
  display: grid;
  gap: 6px;

  label {
    font-size: 15px;
    color: ${cores.tintaSuave};
  }

  input,
  select,
  textarea {
    width: 100%;
    min-height: 48px;
    padding: 10px 14px;
    font-size: 16px;
    background: ${cores.branco};
    border: 1px solid ${cores.salvia};
    border-radius: 4px;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  textarea {
    resize: vertical;
  }

  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: ${cores.dourado};
    box-shadow: 0 0 0 3px ${cores.linha};
  }
`

export const Opcoes = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`

export const Opcao = styled.div<{ isActive: boolean }>`
  position: relative;

  input {
    position: absolute;
    opacity: 0;
  }

  label {
    display: grid;
    place-items: center;
    min-height: 48px;
    padding: 8px;
    text-align: center;
    border: 1px solid ${({ isActive }) => (isActive ? cores.oliva : cores.salvia)};
    border-radius: 4px;
    background: ${({ isActive }) => (isActive ? cores.oliva : 'transparent')};
    color: ${({ isActive }) => (isActive ? cores.marfim : cores.tinta)};
    cursor: pointer;
    transition: background 0.2s, color 0.2s;
  }

  input:focus-visible + label {
    outline: 2px solid ${cores.dourado};
    outline-offset: 2px;
  }
`

export const Erro = styled.p`
  font-size: 15px;
  color: ${cores.douradoEscuro};
`

export const Sucesso = styled.div`
  display: grid;
  justify-items: center;
  gap: 16px;
  padding: 24px 0;
  text-align: center;
  color: ${cores.tintaSuave};
`

export const Obrigado = styled.p`
  font-family: ${fontes.script};
  font-size: clamp(44px, 6vw, 56px);
  line-height: 1.1;
  color: ${cores.oliva};
`

/* Variante minimal: coluna única, campos só com linha, presença em botão deslizante */

export const MinGrade = styled.div`
  display: grid;
  gap: clamp(36px, 5vw, 56px);
  max-width: 560px;
  margin: 0 auto;
`

export const MinCabecalho = styled.div`
  display: grid;
  justify-items: center;
  gap: 14px;
  text-align: center;
`

export const MinTitulo = styled.h2`
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: clamp(28px, 4vw, 40px);
  line-height: 1.15;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${cores.nevoa};
`

export const MinDescricao = styled.p`
  max-width: 28em;
  color: ${cores.regua};
`

export const MinForm = styled.form`
  display: grid;
  gap: 30px;
`

export const MinSegmento = styled.div<{ variant: 'sim' | 'nao' }>`
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  padding: 4px;
  border: 1px solid ${cores.linha};
  border-radius: 999px;

  &::before {
    content: '';
    position: absolute;
    top: 4px;
    bottom: 4px;
    left: 4px;
    width: calc(50% - 4px);
    border-radius: 999px;
    background: ${cores.sol};
    transform: translateX(${({ variant }) => (variant === 'sim' ? '0' : '100%')});
    transition: transform 0.45s cubic-bezier(0.65, 0, 0.25, 1);
  }
`

export const MinOpcao = styled.div<{ isActive: boolean }>`
  position: relative;

  input {
    position: absolute;
    opacity: 0;
  }

  label {
    display: grid;
    place-items: center;
    min-height: 46px;
    font-size: 15px;
    letter-spacing: 0.04em;
    color: ${({ isActive }) => (isActive ? cores.tostadoEscuro : cores.nevoa)};
    cursor: pointer;
    transition: color 0.3s;
  }

  input:focus-visible + label {
    outline: 2px solid ${cores.sol};
    outline-offset: 2px;
    border-radius: 999px;
  }
`

export const MinCampo = styled.div`
  position: relative;

  input,
  textarea {
    display: block;
    width: 100%;
    padding: 24px 0 10px;
    border: 0;
    border-bottom: 1px solid ${cores.linha};
    border-radius: 0;
    background: transparent;
    color: ${cores.nevoa};
    font-size: 17px;
    resize: none;
  }

  input:focus,
  textarea:focus {
    outline: none;
  }

  label {
    position: absolute;
    left: 0;
    top: 24px;
    color: ${cores.regua};
    pointer-events: none;
    transform-origin: left top;
    transition: transform 0.3s ease, color 0.3s ease;
  }

  input:focus + label,
  input:not(:placeholder-shown) + label,
  textarea:focus + label,
  textarea:not(:placeholder-shown) + label {
    transform: translateY(-22px) scale(0.8);
    color: ${cores.sol};
  }

  span {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background: ${cores.sol};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.5s cubic-bezier(0.65, 0, 0.25, 1);
  }

  input:focus ~ span,
  textarea:focus ~ span {
    transform: scaleX(1);
  }
`

export const MinPessoas = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: ${cores.regua};

  div {
    display: flex;
    align-items: center;
    gap: 18px;
  }

  button {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: 1px solid ${cores.linha};
    border-radius: 50%;
    background: transparent;
    color: ${cores.nevoa};
    font-size: 18px;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s, color 0.2s;
  }

  button:hover:not(:disabled) {
    border-color: ${cores.sol};
    color: ${cores.sol};
  }

  button:disabled {
    opacity: 0.35;
    cursor: default;
  }

  output {
    min-width: 1.4em;
    font-family: ${fontes.titulo};
    font-size: 24px;
    text-align: center;
    color: ${cores.nevoa};
  }
`

export const MinErro = styled.p`
  font-size: 15px;
  color: ${cores.sol};
`

export const MinEnviar = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  min-height: 56px;
  margin-top: 6px;
  border: 0;
  border-radius: 999px;
  background: ${cores.sol};
  color: ${cores.tostadoEscuro};
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.25s, box-shadow 0.25s, opacity 0.25s;

  &:disabled {
    opacity: 0.7;
    cursor: wait;
  }

  span {
    font-size: 18px;
    transition: transform 0.3s ease;
  }

  &:hover {
    background: ${cores.nevoa};
    box-shadow: 0 10px 30px ${cores.ambar};
  }

  &:hover span {
    transform: translateX(6px);
  }

  &:focus-visible {
    outline: 2px solid ${cores.nevoa};
    outline-offset: 3px;
  }
`

const tracar = keyframes`
  to { stroke-dashoffset: 0; }
`

export const MinSucesso = styled.div`
  display: grid;
  justify-items: center;
  gap: 16px;
  text-align: center;
`

export const MinCheck = styled.svg`
  width: 64px;
  height: 64px;
  fill: none;
  stroke: ${cores.sol};
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;

  circle {
    stroke-dasharray: 151;
    stroke-dashoffset: 151;
    animation: ${tracar} 0.9s ease forwards;
  }

  path {
    stroke-dasharray: 40;
    stroke-dashoffset: 40;
    animation: ${tracar} 0.5s ease 0.8s forwards;
  }
`

export const MinLink = styled.button`
  border: 0;
  background: none;
  color: ${cores.sol};
  font-size: 15px;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
`
