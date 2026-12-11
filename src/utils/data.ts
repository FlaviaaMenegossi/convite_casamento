import { useEffect, useState } from 'react'
import { casamento } from '../data/casamento'

const MES = casamento.mes - 1

/**
 * Ano do próximo 12/12 que ainda não terminou.
 * Até 23h59 do dia 12/12 o convite mostra o ano corrente;
 * a partir de 13/12 ele já mostra o 12/12 do ano seguinte.
 */
export const getAnoDoCasamento = (agora = new Date()) => {
  const ano = agora.getFullYear()
  const fimDoDia = new Date(ano, MES, casamento.dia, 23, 59, 59, 999)
  return agora > fimDoDia ? ano + 1 : ano
}

export const getDataCerimonia = (agora = new Date()) =>
  new Date(
    getAnoDoCasamento(agora),
    MES,
    casamento.dia,
    casamento.cerimonia.hora,
    casamento.cerimonia.minuto
  )

/** Prazo de confirmação: um mês antes. Retorna null se já passou. */
export const getPrazoConfirmacao = (agora = new Date()) => {
  const cerimonia = getDataCerimonia(agora)
  const prazo = new Date(cerimonia.getFullYear(), cerimonia.getMonth() - 1, cerimonia.getDate())
  return agora > prazo ? null : prazo
}

export const formatarHora = (hora: number, minuto: number) =>
  `${hora}h${minuto ? String(minuto).padStart(2, '0') : ''}`

export const diaDaSemana = (data: Date) => data.toLocaleDateString('pt-BR', { weekday: 'long' })

export const nomeDoMes = (data: Date) => data.toLocaleDateString('pt-BR', { month: 'long' })

export const dataPorExtenso = (data: Date) =>
  data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

export const tempoRestante = (alvo: Date, agora: Date) => {
  const ms = Math.max(0, alvo.getTime() - agora.getTime())
  return {
    ms,
    dias: Math.floor(ms / 86_400_000),
    horas: Math.floor(ms / 3_600_000) % 24,
    minutos: Math.floor(ms / 60_000) % 60,
    segundos: Math.floor(ms / 1000) % 60
  }
}

const paraAgenda = (d: Date) =>
  `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`

export const linkAgenda = (inicio: Date) => {
  const fim = new Date(inicio.getTime() + 8 * 3_600_000)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Casamento de ${casamento.noiva} & ${casamento.noivo}`,
    dates: `${paraAgenda(inicio)}/${paraAgenda(fim)}`,
    details: `Cerimônia às ${formatarHora(casamento.cerimonia.hora, casamento.cerimonia.minuto)}. Recepção em seguida, na ${casamento.recepcao.local}.`,
    location: `${casamento.cerimonia.local}, ${casamento.cerimonia.endereco}`
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export const linkMapa = (endereco: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`

/** Relógio que atualiza a cada `intervalo` ms. */
export const useAgora = (intervalo = 1000) => {
  const [agora, setAgora] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setAgora(new Date()), intervalo)
    return () => window.clearInterval(id)
  }, [intervalo])
  return agora
}
