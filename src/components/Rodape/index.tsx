import Revelar from '../Revelar'
import * as S from './styles'
import Ramo from '../Ramo'
import Icone from '../Icone'
import { casamento } from '../../data/casamento'
import { getDataCerimonia } from '../../utils/data'
import type { Cor } from '../../styles'

type Props = {
  background?: Cor
  ramos?: boolean
}

const Rodape = ({ background = 'olivaEscuro', ramos = true }: Props) => {
  const data = getDataCerimonia()

  return (
    <S.Container background={background}>
      <div className="container">
        <Revelar efeito="focar">
        <S.Conteudo>
          {ramos && (
            <S.Ramos>
              <Ramo width="110px" rotacao={-10} />
              <Ramo width="110px" espelhar rotacao={10} />
            </S.Ramos>
          )}
          <S.Frase>Esperamos você!</S.Frase>
          <S.Nomes>
            {casamento.noiva} & {casamento.noivo}
          </S.Nomes>
          <S.Data>
            {String(casamento.dia).padStart(2, '0')}.{String(casamento.mes).padStart(2, '0')}.{data.getFullYear()}
          </S.Data>
          <S.Contato href={`tel:+55${casamento.cerimonial.telefone.replace(/\D/g, '')}`}>
            <Icone nome="telefone" size={18} />
            {casamento.cerimonial.nome}: {casamento.cerimonial.telefone}
          </S.Contato>
        </S.Conteudo>
        </Revelar>
        <S.Nota>Convite digital de demonstração. Locais, textos, telefone e fotos são ilustrativos.</S.Nota>
      </div>
    </S.Container>
  )
}

export default Rodape
