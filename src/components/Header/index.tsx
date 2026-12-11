import { Link } from 'react-router-dom'
import * as S from './styles'
import Icone from '../Icone'
import { casamento } from '../../data/casamento'
import type { Tema } from '../../styles'
import { useAppDispatch, useAppSelector } from '../../store'
import { abrir } from '../../store/reducers/cart'

export type LinkSecao = { hash: string; texto: string }

type Props = {
  links?: LinkSecao[]
  variant?: Tema
}

const Header = ({ links = [], variant = 'oliva' }: Props) => {
  const Container = variant === 'dourado' ? S.ContainerDourado : S.Container
  const inicio = '/'
  const dispatch = useAppDispatch()
  const quantidade = useAppSelector((s) => s.cart.itens.reduce((t, i) => t + i.quantidade, 0))

  return (
    <Container>
      <S.Barra className="container">
        <S.Monograma as={Link} to={inicio} aria-label="Início do convite">
          {casamento.noiva[0]}
          <span>&</span>
          {casamento.noivo[0]}
        </S.Monograma>

        <S.Nav aria-label="Seções do convite">
          {links.map((l) => (
            <S.ItemOculto key={l.hash} as={Link} to={{ pathname: inicio, hash: l.hash }}>
              {l.texto}
            </S.ItemOculto>
          ))}
          <S.Item as={Link} to="/presentes">
            Presentes
          </S.Item>
          <S.Carrinho type="button" onClick={() => dispatch(abrir())} aria-label={`Carrinho de presentes, ${quantidade} itens`}>
            <Icone nome="sacola" size={20} />
            {quantidade > 0 && <S.Contador>{quantidade}</S.Contador>}
          </S.Carrinho>
          <S.Confirmar as={Link} to={{ pathname: inicio, hash: '#confirmar' }}>
            Confirmar presença
          </S.Confirmar>
        </S.Nav>
      </S.Barra>
    </Container>
  )
}

export default Header
