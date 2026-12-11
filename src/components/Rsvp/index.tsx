import { useState, type FormEvent } from 'react'
import Revelar from '../Revelar'
import * as S from './styles'
import Botao from '../Botao'
import Ramo from '../Ramo'
import { casamento } from '../../data/casamento'
import { dataPorExtenso, getPrazoConfirmacao } from '../../utils/data'
import type { Cor } from '../../styles'
import { enviarConfirmacao, type Confirmacao } from '../../services/confirmacao'

type Resposta = Confirmacao

const CHAVE = 'convite-fv-rsvp'

const lerResposta = (): Resposta | null => {
  try {
    const salvo = localStorage.getItem(CHAVE)
    return salvo ? (JSON.parse(salvo) as Resposta) : null
  } catch {
    return null
  }
}

type Props = {
  background?: Cor
  ramo?: boolean
  variant?: 'classico' | 'minimal'
}

const MAX_PESSOAS = 6

const Rsvp = ({ background = 'oliva', ramo = true, variant = 'classico' }: Props) => {
  const [resposta, setResposta] = useState<Resposta | null>(lerResposta)
  const [form, setForm] = useState<Resposta>({ nome: '', telefone: '', presenca: 'sim', pessoas: 1, mensagem: '' })
  const [erro, setErro] = useState('')
  const prazo = getPrazoConfirmacao()

  const [enviando, setEnviando] = useState(false)

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    if (enviando) return
    if (form.nome.trim().length < 3) {
      setErro('Escreva seu nome completo, por favor.')
      return
    }
    setErro('')
    const nova = { ...form, nome: form.nome.trim() }
    setEnviando(true)
    try {
      await enviarConfirmacao(nova)
      localStorage.setItem(CHAVE, JSON.stringify(nova))
      setResposta(nova)
    } catch {
      setErro('Não conseguimos enviar agora. Verifique sua internet e tente de novo.')
    } finally {
      setEnviando(false)
    }
  }

  const refazer = () => {
    if (resposta) setForm(resposta)
    localStorage.removeItem(CHAVE)
    setResposta(null)
  }

  const primeiroNome = resposta?.nome.split(' ')[0] ?? ''
  const prazoTexto = prazo
    ? `Pedimos que confirme até ${dataPorExtenso(prazo)}.`
    : 'Sua resposta nos ajuda a preparar tudo com carinho.'

  if (variant === 'minimal') {
    const mudarPessoas = (delta: number) =>
      setForm({ ...form, pessoas: Math.min(MAX_PESSOAS, Math.max(1, form.pessoas + delta)) })

    return (
      <S.Container id="confirmar" background={background}>
        <div className="container">
          <S.MinGrade>
            {!resposta && (
              <Revelar efeito="focar">
                <S.MinCabecalho>
                  <S.MinTitulo>Confirme sua presença</S.MinTitulo>
                  <S.MinDescricao>{prazoTexto}</S.MinDescricao>
                </S.MinCabecalho>
              </Revelar>
            )}

            <Revelar efeito="subir" atraso={0.2}>
              {resposta ? (
                <S.MinSucesso>
                  <S.MinCheck viewBox="0 0 52 52" aria-hidden>
                    <circle cx="26" cy="26" r="24" />
                    <path d="M15 27 L23 35 L38 19" />
                  </S.MinCheck>
                  <S.MinTitulo as="p">{resposta.presenca === 'sim' ? 'Presença confirmada' : 'Obrigado por avisar'}</S.MinTitulo>
                  <S.MinDescricao>
                    {resposta.presenca === 'sim'
                      ? `${primeiroNome}, reservamos ${resposta.pessoas} ${resposta.pessoas === 1 ? 'lugar' : 'lugares'} para você. Nos vemos no dia 12!`
                      : `${primeiroNome}, você estará em nossos corações.`}
                  </S.MinDescricao>
                  <S.MinLink type="button" onClick={refazer}>
                    Alterar resposta
                  </S.MinLink>
                </S.MinSucesso>
              ) : (
                <S.MinForm onSubmit={enviar} noValidate>
                  <S.MinSegmento role="radiogroup" aria-label="Você vai?" variant={form.presenca}>
                    <S.MinOpcao isActive={form.presenca === 'sim'}>
                      <input type="radio" id="rsvp-sim" name="presenca" checked={form.presenca === 'sim'} onChange={() => setForm({ ...form, presenca: 'sim' })} />
                      <label htmlFor="rsvp-sim">Estarei lá</label>
                    </S.MinOpcao>
                    <S.MinOpcao isActive={form.presenca === 'nao'}>
                      <input type="radio" id="rsvp-nao" name="presenca" checked={form.presenca === 'nao'} onChange={() => setForm({ ...form, presenca: 'nao' })} />
                      <label htmlFor="rsvp-nao">Não poderei ir</label>
                    </S.MinOpcao>
                  </S.MinSegmento>

                  <S.MinCampo>
                    <input id="rsvp-nome" placeholder=" " value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} autoComplete="name" />
                    <label htmlFor="rsvp-nome">Nome completo</label>
                    <span aria-hidden />
                  </S.MinCampo>

                  <S.MinCampo>
                    <input
                      id="rsvp-telefone"
                      type="tel"
                      inputMode="tel"
                      placeholder=" "
                      value={form.telefone}
                      onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                      autoComplete="tel"
                    />
                    <label htmlFor="rsvp-telefone">WhatsApp</label>
                    <span aria-hidden />
                  </S.MinCampo>

                  {form.presenca === 'sim' && (
                    <S.MinPessoas>
                      <span id="rsvp-pessoas">Quantas pessoas, contando você</span>
                      <div role="group" aria-labelledby="rsvp-pessoas">
                        <button type="button" onClick={() => mudarPessoas(-1)} disabled={form.pessoas <= 1} aria-label="Menos uma pessoa">
                          −
                        </button>
                        <output aria-live="polite">{form.pessoas}</output>
                        <button type="button" onClick={() => mudarPessoas(1)} disabled={form.pessoas >= MAX_PESSOAS} aria-label="Mais uma pessoa">
                          +
                        </button>
                      </div>
                    </S.MinPessoas>
                  )}

                  <S.MinCampo>
                    <textarea id="rsvp-mensagem" rows={2} placeholder=" " value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} />
                    <label htmlFor="rsvp-mensagem">Recado para os noivos (opcional)</label>
                    <span aria-hidden />
                  </S.MinCampo>

                  {erro && <S.MinErro role="alert">{erro}</S.MinErro>}

                  <S.MinEnviar type="submit" disabled={enviando}>
                    {enviando ? 'Enviando…' : 'Enviar confirmação'} {!enviando && <span aria-hidden>→</span>}
                  </S.MinEnviar>
                </S.MinForm>
              )}
            </Revelar>
          </S.MinGrade>
        </div>
      </S.Container>
    )
  }

  return (
    <S.Container id="confirmar" background={background}>
      {ramo && (
        <S.RamoFundo>
          <Ramo width="100%" cor="olivaMedio" rotacao={20} />
        </S.RamoFundo>
      )}
      <div className="container">
        <S.Grade>
          <Revelar efeito="esquerda">
          <S.Texto>
            <S.Titulo>Confirme sua presença</S.Titulo>
            <S.Descricao>
              {prazo
                ? `Pedimos que confirme até ${dataPorExtenso(prazo)}, para prepararmos tudo com carinho.`
                : 'Confirme o quanto antes: sua resposta nos ajuda a preparar tudo com carinho.'}
            </S.Descricao>
            <S.Descricao>
              Dúvidas? Fale com o {casamento.cerimonial.nome} pelo telefone{' '}
              <S.Telefone href={`tel:+55${casamento.cerimonial.telefone.replace(/\D/g, '')}`}>{casamento.cerimonial.telefone}</S.Telefone>.
            </S.Descricao>
          </S.Texto>
          </Revelar>

          <Revelar efeito="subir" atraso={0.2}>
          <S.Cartao>
            {resposta ? (
              <S.Sucesso>
                <S.Obrigado>{resposta.presenca === 'sim' ? 'Que alegria!' : 'Sentiremos sua falta'}</S.Obrigado>
                <p>
                  {resposta.presenca === 'sim'
                    ? `${resposta.nome.split(' ')[0]}, sua presença está confirmada para ${resposta.pessoas} ${resposta.pessoas === 1 ? 'pessoa' : 'pessoas'}. Nos vemos no dia 12!`
                    : `${resposta.nome.split(' ')[0]}, obrigado por avisar. Você estará em nossos corações.`}
                </p>
                <Botao variant="contorno" size="sm" onClick={refazer}>
                  Alterar resposta
                </Botao>
              </S.Sucesso>
            ) : (
              <S.Form onSubmit={enviar} noValidate>
                <S.Campo>
                  <label htmlFor="rsvp-nome">Nome completo</label>
                  <input id="rsvp-nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} autoComplete="name" />
                </S.Campo>

                <S.Campo>
                  <label htmlFor="rsvp-telefone">WhatsApp</label>
                  <input
                    id="rsvp-telefone"
                    type="tel"
                    inputMode="tel"
                    placeholder="(11) 90000-0000"
                    value={form.telefone}
                    onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                    autoComplete="tel"
                  />
                </S.Campo>

                <S.Opcoes role="radiogroup" aria-label="Você vai?">
                  <S.Opcao isActive={form.presenca === 'sim'}>
                    <input type="radio" id="rsvp-sim" name="presenca" checked={form.presenca === 'sim'} onChange={() => setForm({ ...form, presenca: 'sim' })} />
                    <label htmlFor="rsvp-sim">Estarei lá</label>
                  </S.Opcao>
                  <S.Opcao isActive={form.presenca === 'nao'}>
                    <input type="radio" id="rsvp-nao" name="presenca" checked={form.presenca === 'nao'} onChange={() => setForm({ ...form, presenca: 'nao' })} />
                    <label htmlFor="rsvp-nao">Não poderei ir</label>
                  </S.Opcao>
                </S.Opcoes>

                {form.presenca === 'sim' && (
                  <S.Campo>
                    <label htmlFor="rsvp-pessoas">Quantas pessoas, contando você?</label>
                    <select id="rsvp-pessoas" value={form.pessoas} onChange={(e) => setForm({ ...form, pessoas: Number(e.target.value) })}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'pessoa' : 'pessoas'}
                        </option>
                      ))}
                    </select>
                  </S.Campo>
                )}

                <S.Campo>
                  <label htmlFor="rsvp-mensagem">Recado para os noivos (opcional)</label>
                  <textarea id="rsvp-mensagem" rows={3} value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} />
                </S.Campo>

                {erro && <S.Erro role="alert">{erro}</S.Erro>}

                <Botao type="submit" variant="oliva" disabled={enviando}>
                  {enviando ? 'Enviando…' : 'Enviar confirmação'}
                </Botao>
              </S.Form>
            )}
          </S.Cartao>
          </Revelar>
        </S.Grade>
      </div>
    </S.Container>
  )
}

export default Rsvp
