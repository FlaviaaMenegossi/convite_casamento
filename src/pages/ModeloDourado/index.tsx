import { useEffect, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import Revelar from '../../components/Revelar'
import * as S from './styles'
import Botao from '../../components/Botao'
import Icone, { type NomeIcone } from '../../components/Icone'
import Rsvp from '../../components/Rsvp'
import Particulas from '../../components/Particulas'
import LogoIgreja from '../../components/LogoIgreja'
import Rodape from '../../components/Rodape'
import EntradaFoto from '../../components/EntradaFoto'
import { casamento } from '../../data/casamento'
import { fotos } from '../../assets/images'
import { useEmVista, useEntrada, useParallax } from '../../utils/efeitos'
import {
  dataPorExtenso,
  diaDaSemana,
  formatarHora,
  getDataCerimonia,
  linkAgenda,
  linkMapa,
  tempoRestante,
  useAgora
} from '../../utils/data'

const ModeloDourado = () => {
  const agora = useAgora()
  const data = getDataCerimonia(agora)
  const t = tempoRestante(data, agora)
  const hora = formatarHora(casamento.cerimonia.hora, casamento.cerimonia.minuto)

  const [entrada, fecharEntrada] = useEntrada()
  const parallaxFaixa = useParallax<HTMLImageElement>(0.22)
  const [refAtalhos, atalhosVisiveis] = useEmVista<HTMLDivElement>('0px 0px -12% 0px', true)
  const [refEmblema, emblemaVisivel] = useEmVista<HTMLDivElement>('0px 0px -12% 0px', true)
  const parallaxEspera = useParallax<HTMLImageElement>(0.18)
  const [refEspera, esperaVisivel] = useEmVista<HTMLDivElement>()
  const [refLocais, locaisVisiveis] = useEmVista<HTMLDivElement>()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  type Atalho = { rotulo: string; icone: NomeIcone; href?: string; to?: string; externo?: boolean }
  const atalhos: Atalho[] = [
    { rotulo: 'Confirmar presença', icone: 'coracao', href: '#confirmar' },
    {
      rotulo: 'Cerimônia',
      icone: 'igreja',
      href: linkMapa(`${casamento.cerimonia.local}, ${casamento.cerimonia.endereco}`),
      externo: true
    },
    {
      rotulo: 'Local da festa',
      icone: 'taca',
      href: linkMapa(`${casamento.recepcao.local}, ${casamento.recepcao.endereco}`),
      externo: true
    },
    { rotulo: 'Presentes', icone: 'presente', to: '/presentes' }
  ]

  const contagem = [
    { n: t.dias, r: 'dias' },
    { n: t.horas, r: 'horas' },
    { n: t.minutos, r: 'min' },
    { n: t.segundos, r: 'seg' }
  ]

  return (
    <>
      {entrada && (
        <EntradaFoto
          foto={fotos.caminhada}
          posicaoFoto="50% 42%"
          tema="nevoa"
          particulas="petalas"
          corParticulas="branco"
          fotoAba={fotos.contraLuz}
          posicaoAba="50% 40%"
          fotoCorpo={fotos.beijoColina}
          posicaoCorpo="50% 62%"
          selo="lacre"
          aberturaNatural
          onFim={fecharEntrada}
        />
      )}
      <S.Hero>
        <S.HeroFoto key={entrada ? 'espera' : 'anima'} src={fotos.contraLuz} alt={`${casamento.noiva} e ${casamento.noivo} no pôr do sol`} />
        <S.LuzDeFilme aria-hidden />
        <S.HeroTexto key={entrada ? 'texto-espera' : 'texto-anima'}>
          <S.Vao>Com a bênção de Deus, vamos nos casar</S.Vao>
          <S.Nomes>
            <span>{casamento.noiva}</span>
            <S.E>&</S.E>
            <span>{casamento.noivo}</span>
          </S.Nomes>
          <S.DataHero>
            {diaDaSemana(data)}, {dataPorExtenso(data)}, às {hora}
          </S.DataHero>
        </S.HeroTexto>
        <S.Rolar href="#versiculo" aria-label="Rolar para o convite">
          <span />
        </S.Rolar>
      </S.Hero>

      <S.Versiculo id="versiculo">
        <div className="container">
          <Revelar efeito="focar" atraso={0.2} duracao={1.6}>
            <S.Citacao>“{casamento.versiculo.texto}”</S.Citacao>
          </Revelar>
          <Revelar efeito="subir" atraso={0.5}>
            <S.Referencia>{casamento.versiculo.referencia}</S.Referencia>
          </Revelar>
        </div>
      </S.Versiculo>

      <S.Faixa>
        <S.FaixaFoto ref={parallaxFaixa} src={fotos.bracoDado} alt="" loading="lazy" />
        <S.FaixaConteudo className="container">
          <Revelar efeito="focar">
          <S.FaixaTitulo>{t.ms === 0 ? 'É hoje!' : 'Contando os dias'}</S.FaixaTitulo>
          <S.Contagem>
            {contagem.map((c) => (
              <div key={c.r}>
                <strong>{String(c.n).padStart(2, '0')}</strong>
                <span>{c.r}</span>
              </div>
            ))}
          </S.Contagem>
          </Revelar>
          <Botao href={linkAgenda(data)} externo variant="contornoClaro" size="sm">
            Salvar na agenda
          </Botao>
        </S.FaixaConteudo>
      </S.Faixa>

      <S.Locais id="local">
        <S.LocaisLayout className="container">
          <S.Emblema ref={refEmblema}>
            <LogoIgreja isActive={emblemaVisivel} titulo={casamento.cerimonia.local} />
          </S.Emblema>
          <div>
          <Revelar efeito="focar">
            <S.Titulo>Onde e quando</S.Titulo>
          </Revelar>
          <S.LocaisGrade ref={refLocais} isActive={locaisVisiveis}>
            {[casamento.cerimonia, casamento.recepcao].map((ev) => (
              <S.Local key={ev.titulo}>
                <S.LocalHora>{formatarHora(ev.hora, ev.minuto)}</S.LocalHora>
                <div>
                  <S.LocalTipo>{ev.titulo}</S.LocalTipo>
                  <S.LocalNome>{ev.local}</S.LocalNome>
                  <S.LocalEndereco>{ev.endereco}</S.LocalEndereco>
                  <S.LinkMapa href={linkMapa(`${ev.local}, ${ev.endereco}`)} target="_blank" rel="noreferrer">
                    Ver no mapa
                  </S.LinkMapa>
                </div>
              </S.Local>
            ))}
          </S.LocaisGrade>
          <S.Traje>
            Traje: <strong>{casamento.traje}</strong>. {casamento.observacaoTraje}
          </S.Traje>
          </div>
        </S.LocaisLayout>
      </S.Locais>

      <S.Atalhos>
        <div className="container">
          <Revelar efeito="focar">
            <S.AtalhosSobre>Tudo o que você precisa, a um toque</S.AtalhosSobre>
            <S.AtalhosTitulo>Toque para interagir</S.AtalhosTitulo>
          </Revelar>
          <S.Medalhas ref={refAtalhos} isActive={atalhosVisiveis}>
            {atalhos.map((a, i) => {
              const conteudo = (
                <>
                  <svg viewBox="0 0 200 200" aria-hidden>
                    <defs>
                      <path id={`arco-${i}`} d="M 12,114 A 88,88 0 0 1 188,114" />
                    </defs>
                    <text>
                      <textPath href={`#arco-${i}`} startOffset="50%" textAnchor="middle">
                        {a.rotulo}
                      </textPath>
                    </text>
                  </svg>
                  <S.Disco>
                    <Icone nome={a.icone} size={34} cor="sol" />
                  </S.Disco>
                </>
              )
              const estilo = { '--i': i } as CSSProperties
              return a.to ? (
                <S.Medalha key={a.rotulo} as={Link} to={a.to} aria-label={a.rotulo} style={estilo}>
                  {conteudo}
                </S.Medalha>
              ) : (
                <S.Medalha
                  key={a.rotulo}
                  href={a.href}
                  target={a.externo ? '_blank' : undefined}
                  rel={a.externo ? 'noreferrer' : undefined}
                  aria-label={a.rotulo}
                  style={estilo}
                >
                  {conteudo}
                </S.Medalha>
              )
            })}
          </S.Medalhas>
        </div>
      </S.Atalhos>

      <S.Espera>
        <S.EsperaFoto ref={parallaxEspera} src={fotos.ceuAzul} alt={`${casamento.noiva} e ${casamento.noivo} no alto da colina`} loading="lazy" />
        <Particulas tipo="brilhos" cor="sol" quantidade={26} zIndex={1} semente={21} />
        <S.EsperaTexto ref={refEspera}>
          <S.EsperaFrase isActive={esperaVisivel}>Esperamos por você</S.EsperaFrase>
          <S.EsperaData isActive={esperaVisivel}>
              {String(casamento.dia).padStart(2, '0')} . {String(casamento.mes).padStart(2, '0')} . {data.getFullYear()}
          </S.EsperaData>
        </S.EsperaTexto>
      </S.Espera>

      <Rsvp background="tostado" ramo={false} variant="minimal" />
      <Rodape background="tostadoEscuro" ramos={false} />
    </>
  )
}

export default ModeloDourado
