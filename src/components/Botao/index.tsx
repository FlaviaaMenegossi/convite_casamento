import type { ReactNode } from 'react'
import * as S from './styles'

type Props = {
  children: ReactNode
  variant?: S.Variante
  size?: S.Tamanho
  to?: string
  href?: string
  externo?: boolean
  type?: 'button' | 'submit'
  onClick?: () => void
  disabled?: boolean
  title?: string
}

const Botao = ({ children, variant = 'dourado', size = 'md', to, href, externo, type = 'button', onClick, disabled, title }: Props) => {
  if (to) {
    return (
      <S.BotaoLink to={to} variant={variant} size={size} title={title}>
        {children}
      </S.BotaoLink>
    )
  }

  if (href) {
    return (
      <S.BotaoAncora
        href={href}
        variant={variant}
        size={size}
        title={title}
        target={externo ? '_blank' : undefined}
        rel={externo ? 'noreferrer' : undefined}
      >
        {children}
      </S.BotaoAncora>
    )
  }

  return (
    <S.Botao type={type} onClick={onClick} disabled={disabled} variant={variant} size={size} title={title}>
      {children}
    </S.Botao>
  )
}

export default Botao
