import * as S from './styles'
import Icone from '../Icone'
import Botao from '../Botao'
import { formatarPreco, type Presente } from '../../services/api'
import { useAppDispatch, useAppSelector } from '../../store'
import { adicionar } from '../../store/reducers/cart'
import type { Tema } from '../../styles'

type Props = {
  presente: Presente
  variant?: Tema
}

const CardPresente = ({ presente, variant = 'oliva' }: Props) => {
  const dourado = variant === 'dourado'
  const dispatch = useAppDispatch()
  const noCarrinho = useAppSelector((s) => s.cart.itens.find((i) => i.id === presente.id)?.quantidade ?? 0)

  return (
    <S.Card isActive={noCarrinho > 0} variant={variant}>
      <S.Topo>
        <S.Icone>
          <Icone nome={presente.icone} size={30} cor="douradoEscuro" />
        </S.Icone>
        <S.Categoria>{presente.categoria}</S.Categoria>
      </S.Topo>
      <S.Titulo>{presente.titulo}</S.Titulo>
      <S.Descricao>{presente.descricao}</S.Descricao>
      <S.Rodape>
        <S.Preco>{formatarPreco(presente.preco)}</S.Preco>
        <Botao
          variant={noCarrinho ? (dourado ? 'tostado' : 'oliva') : dourado ? 'contornoTostado' : 'contorno'}
          size="sm" onClick={() => dispatch(adicionar(presente))}>
          <Icone nome={noCarrinho ? 'check' : 'mais'} size={16} />
          {noCarrinho ? `Escolhido (${noCarrinho})` : 'Presentear'}
        </Botao>
      </S.Rodape>
    </S.Card>
  )
}

export default CardPresente
