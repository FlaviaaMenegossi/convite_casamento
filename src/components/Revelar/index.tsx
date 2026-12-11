import type { ReactNode } from 'react'
import * as S from './styles'
import { useEmVista } from '../../utils/efeitos'

type Props = {
  children: ReactNode
  efeito?: S.Efeito
  atraso?: number
  duracao?: number
  className?: string
}

// Envolve qualquer bloco para ele entrar na tela com animação ao rolar a página.
const Revelar = ({ children, efeito = 'subir', atraso = 0, duracao = 1.1, className }: Props) => {
  const [ref, visivel] = useEmVista<HTMLDivElement>()

  return (
    <S.Caixa ref={ref} efeito={efeito} isActive={visivel} atraso={atraso} duracao={duracao} className={className}>
      {children}
    </S.Caixa>
  )
}

export default Revelar
