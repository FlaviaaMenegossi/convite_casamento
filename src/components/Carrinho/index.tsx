import { useEffect, useState } from 'react'
import * as S from './styles'
import Icone from '../Icone'
import Botao from '../Botao'
import { formatarPreco } from '../../services/api'
import { useAppDispatch, useAppSelector } from '../../store'
import { alterarQuantidade, fechar, limpar, remover } from '../../store/reducers/cart'
import { casamento } from '../../data/casamento'
import type { Tema } from '../../styles'

type Props = {
  variant?: Tema
}

const Carrinho = ({ variant = 'oliva' }: Props) => {
  const dispatch = useAppDispatch()
  const { itens, isOpen } = useAppSelector((s) => s.cart)
  const [enviado, setEnviado] = useState(false)
  const total = itens.reduce((t, i) => t + i.preco * i.quantidade, 0)

  useEffect(() => {
    if (!isOpen) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && dispatch(fechar())
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [isOpen, dispatch])

  const finalizar = () => {
    setEnviado(true)
    dispatch(limpar())
  }

  const fecharCarrinho = () => {
    dispatch(fechar())
    setEnviado(false)
  }

  return (
    <>
      <S.Overlay isActive={isOpen} onClick={fecharCarrinho} />
      <S.Painel variant={variant} isActive={isOpen} aria-hidden={!isOpen} aria-label="Presentes escolhidos">
        <S.Cabecalho>
          <S.Titulo>Seus presentes</S.Titulo>
          <S.Fechar type="button" onClick={fecharCarrinho} aria-label="Fechar carrinho">
            <Icone nome="fechar" />
          </S.Fechar>
        </S.Cabecalho>

        {enviado ? (
          <S.Vazio>
            <Icone nome="coracao" size={40} cor="dourado" />
            <S.Agradecimento>Muito obrigado!</S.Agradecimento>
            <p>
              {casamento.noiva} e {casamento.noivo} vão adorar o carinho. Neste convite de demonstração, aqui abriria o
              pagamento por Pix ou cartão.
            </p>
            <Botao variant={variant === 'dourado' ? 'contornoTostado' : 'contorno'} onClick={fecharCarrinho}>
              Voltar ao convite
            </Botao>
          </S.Vazio>
        ) : itens.length === 0 ? (
          <S.Vazio>
            <Icone nome="sacola" size={40} cor="salvia" />
            <p>Nenhum presente escolhido ainda.</p>
            <Botao to="/presentes" variant={variant === 'dourado' ? 'contornoTostado' : 'contorno'} size="sm">
              Ver lista de presentes
            </Botao>
          </S.Vazio>
        ) : (
          <>
            <S.Lista>
              {itens.map((item) => (
                <S.Item key={item.id}>
                  <S.ItemIcone>
                    <Icone nome={item.icone} size={22} cor="douradoEscuro" />
                  </S.ItemIcone>
                  <S.ItemInfo>
                    <S.ItemNome>{item.titulo}</S.ItemNome>
                    <S.ItemPreco>{formatarPreco(item.preco)}</S.ItemPreco>
                    <S.Quantidade>
                      <button type="button" aria-label="Diminuir" onClick={() => dispatch(alterarQuantidade({ id: item.id, quantidade: item.quantidade - 1 }))}>
                        <Icone nome="menos" size={16} />
                      </button>
                      <span>{item.quantidade}</span>
                      <button type="button" aria-label="Aumentar" onClick={() => dispatch(alterarQuantidade({ id: item.id, quantidade: item.quantidade + 1 }))}>
                        <Icone nome="mais" size={16} />
                      </button>
                    </S.Quantidade>
                  </S.ItemInfo>
                  <S.Remover type="button" onClick={() => dispatch(remover(item.id))}>
                    Remover
                  </S.Remover>
                </S.Item>
              ))}
            </S.Lista>

            <S.Resumo>
              <S.Total>
                <span>Total</span>
                <strong>{formatarPreco(total)}</strong>
              </S.Total>
              <Botao variant={variant === 'dourado' ? 'tostado' : 'dourado'} onClick={finalizar}>Presentear os noivos</Botao>
            </S.Resumo>
          </>
        )}
      </S.Painel>
    </>
  )
}

export default Carrinho
