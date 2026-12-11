import { useEffect, useState } from 'react'
import * as S from './styles'
import Header, { type LinkSecao } from '../../components/Header'
import Rodape from '../../components/Rodape'
import Carrinho from '../../components/Carrinho'
import CardPresente from '../../components/CardPresente'
import { fotos } from '../../assets/images'
import type { Tema } from '../../styles'
import { useGetPresentesQuery, type Presente } from '../../services/api'
import { useAppDispatch } from '../../store'
import { fechar } from '../../store/reducers/cart'

type Filtro = 'Todos' | Presente['categoria']
const filtros: Filtro[] = ['Todos', 'Lua de mel', 'Nossa casa']

// Seções do convite que aparecem no menu da lista de presentes.
const secoes: LinkSecao[] = [
  { hash: '#versiculo', texto: 'Versículo' },
  { hash: '#local', texto: 'Local' }
]

const tema: Tema = 'dourado'

const Presentes = () => {
  const dispatch = useAppDispatch()
  const { data: presentes = [], isLoading, isError } = useGetPresentesQuery()
  const [filtro, setFiltro] = useState<Filtro>('Todos')

  useEffect(() => {
    window.scrollTo(0, 0)
    dispatch(fechar())
  }, [dispatch])

  const visiveis = filtro === 'Todos' ? presentes : presentes.filter((p) => p.categoria === filtro)

  return (
    <>
      <Header links={secoes} variant={tema} />
      <main>
        <S.Banner variant={tema}>
          <S.BannerFoto src={fotos.sorrindo} alt="" />
          <div className="container">
            <S.Sobre>Com carinho, para a nossa nova casa</S.Sobre>
            <S.Titulo>Lista de presentes</S.Titulo>
            <S.Texto variant={tema}>
              Escolha um presente e ele vai para a sua sacola. Você pode presentear mais de uma cota do mesmo item.
            </S.Texto>
          </div>
        </S.Banner>

        <S.Conteudo variant={tema}>
          <div className="container">
            <S.Filtros role="tablist" aria-label="Filtrar presentes">
              {filtros.map((f) => (
                <S.Filtro key={f} type="button" role="tab" aria-selected={filtro === f} isActive={filtro === f} variant={tema} onClick={() => setFiltro(f)}>
                  {f}
                </S.Filtro>
              ))}
            </S.Filtros>

            {isError && <S.Mensagem>Não foi possível carregar a lista agora. Tente novamente em instantes.</S.Mensagem>}

            <S.Grade>
              {isLoading
                ? [1, 2, 3, 4].map((n) => <S.Esqueleto key={n} variant={tema} />)
                : visiveis.map((p) => <CardPresente key={p.id} presente={p} variant={tema} />)}
            </S.Grade>
          </div>
        </S.Conteudo>
      </main>
      <Rodape background="tostadoEscuro" ramos={false} />
      <Carrinho variant={tema} />
    </>
  )
}

export default Presentes
