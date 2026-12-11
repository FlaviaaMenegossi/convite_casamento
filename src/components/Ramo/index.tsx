import * as S from './styles'
import type { Cor } from '../../styles'

// Ramo de oliveira desenhado ao longo de uma curva de Bézier:
// as folhas alternam de lado e diminuem em direção à ponta.
const P0 = [12, 228]
const P1 = [150, 70]
const P2 = [372, 22]
const FOLHA = 'M0 0 C9 -10 29 -10 40 0 C29 10 9 10 0 0Z'

const ponto = (t: number) => {
  const a = (1 - t) ** 2
  const b = 2 * (1 - t) * t
  const c = t ** 2
  return [a * P0[0] + b * P1[0] + c * P2[0], a * P0[1] + b * P1[1] + c * P2[1]]
}

const angulo = (t: number) => {
  const dx = 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0])
  const dy = 2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1])
  return (Math.atan2(dy, dx) * 180) / Math.PI
}

const FOLHAS = Array.from({ length: 17 }, (_, i) => {
  const t = (i + 1) / 18
  const [x, y] = ponto(t)
  const lado = i % 2 ? -1 : 1
  return {
    x,
    y,
    rotacao: angulo(t) + lado * (34 + (i % 3) * 6),
    escala: 1.25 - t * 0.55,
    cheia: i % 3 === 0
  }
})

const AZEITONAS = [0.28, 0.52, 0.71].map((t, i) => {
  const [x, y] = ponto(t)
  return { x: x + (i % 2 ? 10 : -6), y: y + 14 }
})

type Props = {
  cor?: Cor
  width?: string
  espelhar?: boolean
  rotacao?: number
  opacidade?: number
  className?: string
}

const Ramo = ({ cor = 'dourado', width = '380px', espelhar = false, rotacao = 0, opacidade = 1, className }: Props) => (
  <S.Svg
    viewBox="0 0 390 250"
    cor={cor}
    width={width}
    espelhar={espelhar}
    rotacao={rotacao}
    opacidade={opacidade}
    className={className}
    aria-hidden
  >
    <path d={`M${P0} Q${P1} ${P2}`} fill="none" strokeWidth="1.6" />
    {FOLHAS.map((f, i) => (
      <g key={i} transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.rotacao.toFixed(1)}) scale(${f.escala.toFixed(2)})`}>
        <path d={FOLHA} className={f.cheia ? 'cheia' : 'vazada'} strokeWidth="0.9" />
        <path d="M3 0 L34 0" fill="none" strokeWidth="0.6" />
      </g>
    ))}
    {AZEITONAS.map((a, i) => (
      <ellipse key={i} cx={a.x} cy={a.y} rx="5.5" ry="7.5" className="azeitona" />
    ))}
  </S.Svg>
)

export default Ramo
