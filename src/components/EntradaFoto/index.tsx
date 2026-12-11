import { useEffect, useState } from 'react'
import Particulas from '../Particulas'
import SeloLacre from '../SeloLacre'
import * as S from './styles'
import { casamento } from '../../data/casamento'
import { getDataCerimonia } from '../../utils/data'
import type { Cor } from '../../styles'
import type { TipoParticula } from '../Particulas/styles'

type Props = {
  foto: string
  fotoRetrato?: string
  tema?: S.Tema
  posicaoFoto?: string
  particulas?: TipoParticula
  corParticulas?: Cor
  // Fotos no envelope: uma na aba e outra na parte de baixo do corpo.
  fotoAba?: string
  fotoCorpo?: string
  posicaoAba?: string
  posicaoCorpo?: string
  // Estilo do selo: dourado liso (padrão) ou lacre de cera com borda ondulada.
  selo?: 'liso' | 'lacre'
  // Abertura natural: o selo afunda no toque, ganha um halo, a luz sobe pelas
  // bordas da aba e o selo vai embora preso à aba.
  aberturaNatural?: boolean
  onFim: () => void
}

type Etapa = 'fechado' | 'abrindo' | 'foto' | 'saindo'

// Entrada em tela cheia: um envelope cobre a foto do casal.
// Ao tocar no selo, a aba sobe, o corpo desce e a foto aparece com os nomes.
const EntradaFoto = ({
  foto, fotoRetrato, tema = 'oliva', posicaoFoto = '50% 50%',
  particulas = 'brilhos',
  corParticulas = 'sol',
  fotoAba,
  fotoCorpo,
  posicaoAba = '50% 40%',
  posicaoCorpo = '50% 50%',
  selo = 'liso',
  aberturaNatural = false,
  onFim
}: Props) => {
  const [etapa, setEtapa] = useState<Etapa>('fechado')
  const ano = getDataCerimonia().getFullYear()
  const dd = String(casamento.dia).padStart(2, '0')
  const mm = String(casamento.mes).padStart(2, '0')

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Na abertura natural, a aba espera a luz chegar aos cantos antes de subir.
  const espera = aberturaNatural ? S.ESPERA_TOQUE : 0

  const abrir = () => {
    if (etapa !== 'fechado') return
    const rapido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEtapa('abrindo')
    window.setTimeout(() => setEtapa('foto'), rapido ? 0 : 2500 + espera * 1000)
  }

  const entrar = () => {
    setEtapa('saindo')
    window.setTimeout(onFim, 700)
  }

  const aberto = etapa !== 'fechado'
  // Com fotos, a aba fica mais curta e os nomes vão para logo abaixo do selo.
  const comFotos = !!(fotoAba || fotoCorpo)

  return (
    <S.Overlay isActive={etapa !== 'saindo'} role="dialog" aria-label="Abertura do convite" comFotos={comFotos} espera={espera}>
      <picture>
        {fotoRetrato && <source media="(orientation: portrait)" srcSet={fotoRetrato} />}
        <S.Foto src={foto} alt={`${casamento.noiva} e ${casamento.noivo}`} posicao={posicaoFoto} isActive={aberto} />
      </picture>
      <S.Veu isActive={etapa === 'foto'} />
      {etapa === 'foto' && <Particulas tipo={particulas} cor={corParticulas} quantidade={34} zIndex={1} />}

      <S.Revelado isActive={etapa === 'foto'}>
        <S.Bencao>Com a bênção de Deus</S.Bencao>
        <S.Nomes>
          {casamento.noiva} <span>&</span> {casamento.noivo}
        </S.Nomes>
        <S.Data>
          {dd} . {mm} . {ano}
        </S.Data>
        <S.Entrar type="button" onClick={entrar}>
          Abrir convite
        </S.Entrar>
      </S.Revelado>

      <S.Corpo tema={tema} isActive={aberto}>
        {fotoCorpo && <S.FotoCorpo src={fotoCorpo} alt="" posicao={posicaoCorpo} />}
        <S.CorpoTexto tema={tema} compacto={comFotos} hidden={selo === 'lacre'}>
          {!comFotos && <S.Para>Para você, com carinho</S.Para>}
          <S.NomesEnvelope tema={tema}>
            {casamento.noiva} & {casamento.noivo}
          </S.NomesEnvelope>
        </S.CorpoTexto>
      </S.Corpo>
      <S.Aba tema={tema} isActive={aberto}>
        {fotoAba && <S.FotoAba src={fotoAba} alt="" posicao={posicaoAba} />}
        <S.Borda viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <polyline points="0,0 50,100 100,0" />
        </S.Borda>
      </S.Aba>

      {aberturaNatural && aberto && (
        <S.Bordas aria-hidden>
          {(['esquerda', 'direita'] as const).map((lado) =>
            Array.from({ length: 12 }, (_, i) => <S.Luz key={`${lado}-${i}`} lado={lado} rastro={i} />)
          )}
        </S.Bordas>
      )}
      {aberturaNatural && <S.Halo isActive={aberto} />}
      <S.Selo
        type="button"
        tema={tema}
        isActive={aberto}
        onClick={abrir}
        aria-label="Abrir o envelope"
        lacre={selo === 'lacre'}
        natural={aberturaNatural}
      >
        {selo === 'lacre' ? (
          <SeloLacre />
        ) : (
          <span>
            {casamento.noiva[0]}
            <small>&</small>
            {casamento.noivo[0]}
          </span>
        )}
      </S.Selo>
      <S.Dica tema={tema} isActive={!aberto} compacto={comFotos} lacre={selo === 'lacre'}>
        {selo === 'lacre' ? 'Abrir' : 'Toque no selo'}
      </S.Dica>
      <S.Pular type="button" tema={tema} isActive={!aberto} onClick={onFim}>
        Pular abertura
      </S.Pular>
    </S.Overlay>
  )
}

export default EntradaFoto
