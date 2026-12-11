import { useId } from 'react'
import * as S from './styles'
import { cores } from '../../styles'

type Props = {
  // Quando verdadeiro, as linhas se desenham uma a uma.
  isActive: boolean
  titulo?: string
}

// Gera uma fileira de traços verticais (balaústres, grades).
const fileira = (x0: number, x1: number, passo: number, y0: number, y1: number) => {
  let d = ''
  for (let x = x0; x <= x1; x += passo) d += `M${x} ${y0} V${y1} `
  return d.trim()
}

// Círculo como path, para poder ser "desenhado" junto com o resto.
const circulo = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy}`

// Janela em arco: x do centro, meia largura, topo do arco e base.
const janela = (cx: number, m: number, topo: number, base: number) =>
  `M${cx - m} ${base} V${topo + m} Q${cx - m} ${topo} ${cx} ${topo} Q${cx + m} ${topo} ${cx + m} ${topo + m} V${base} Z`

// Traços da fachada, na ordem em que são desenhados.
const TRACOS = [
  // torre: agulha, campanário, janela com balcão e relógio
  'M320 0 L303 34 M320 0 L337 34 M299 34 H341',
  'M302 34 V60 M338 34 V60 M314 54 V46 Q314 41 320 41 Q326 41 326 46 V54',
  'M294 60 H346 M292 66 H348',
  'M297 66 V118 M343 66 V118',
  `${janela(320, 8, 76, 106)} M320 76 V106`,
  `M306 106 H334 M306 113 H334 ${fileira(310, 330, 5, 106, 113)}`,
  'M288 118 H352 M286 125 H354',
  'M291 125 V205 M349 125 V205',
  `${circulo(320, 158, 11)} M320 158 V151 M320 158 H325`,

  // cruz, frontão com óculo e platibanda
  'M398 128 V166 M391 138 H405',
  'M349 192 L398 170 L478 205 M349 198 L398 177 L464 205',
  `${circulo(398, 192, 7)} ${circulo(398, 192, 3)}`,
  `M462 180 H526 V205 M462 180 V191 M466 187 H522 ${fileira(470, 518, 6, 187, 205)}`,

  // entablamento e andar de cima
  'M270 205 H530 M270 212 H530',
  'M276 212 V292 M286 212 V292 M318 212 V292 M328 212 V292 M468 212 V292 M478 212 V292 M514 212 V292 M524 212 V292',
  'M291 246 L302 238 L313 246 Z M487 246 L498 238 L509 246 Z',
  `${janela(302, 6, 252, 284)} ${janela(498, 6, 252, 284)}`,
  'M342 240 Q398 226 454 240',
  `${janela(356, 7, 250, 284)} ${janela(384, 7, 250, 284)} ${janela(412, 7, 250, 284)} ${janela(440, 7, 250, 284)}`,

  // cornija do meio e pórtico
  'M266 292 H534 M264 300 H536',
  'M274 300 V470 M286 300 V470 M320 300 V470 M332 300 V470 M464 300 V470 M476 300 V470 M512 300 V470 M524 300 V470',
  'M342 470 V372 A56 52 0 0 1 454 372 V470 M352 470 V372 A46 42 0 0 1 444 372 V470',
  'M380 354 H416 V378 H380 Z M388 366 A10 5 0 1 0 408 366 A10 5 0 1 0 388 366',
  'M382 470 V396 H414 V470 M382 408 H414 M398 408 V470',

  // luminárias e nichos
  'M302 324 V332 M296 332 H308 L305 341 H299 Z M494 324 V332 M488 332 H500 L497 341 H491 Z',
  'M290 368 L302 358 L314 368 Z M482 368 L494 358 L506 368 Z',
  `${janela(302, 7, 374, 420)} ${janela(494, 7, 374, 420)} M494 390 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M489 416 Q494 394 499 416 Z`,

  // base, degraus e grade
  'M262 470 H538 M258 478 H542',
  'M352 478 V486 H444 V478 M342 486 V494 H454 V486',
  `M232 452 H340 M232 460 H340 M456 452 H568 M456 460 H568 ${fileira(236, 332, 12, 446, 494)} ${fileira(464, 560, 12, 446, 494)}`,
  'M228 494 H572',
]

// Fachada da Igreja Matriz de Nossa Senhora do Ó em traço dourado, desenhada
// a partir da foto da igreja. Cada linha tem pathLength=1 para poder ser
// "desenhada" com stroke-dashoffset, de cima (torre) para baixo (grade).
const LogoIgreja = ({ isActive, titulo = 'Igreja Matriz de Nossa Senhora do Ó' }: Props) => {
  const id = useId()
  const gradiente = `ouro-${id}`
  const brilho = `brilho-${id}`

  return (
    <S.Svg viewBox="226 -6 348 510" role="img" aria-label={titulo} isActive={isActive} traco={`url(#${gradiente})`}>
      <defs>
        <linearGradient id={gradiente} gradientUnits="userSpaceOnUse" x1="0" y1="-6" x2="0" y2="504">
          <stop offset="0%" stopColor={cores.douradoClaro} />
          <stop offset="55%" stopColor={cores.dourado} />
          <stop offset="100%" stopColor={cores.douradoEscuro} />
        </linearGradient>
        <linearGradient id={brilho} gradientUnits="userSpaceOnUse" x1="0" y1="-6" x2="0" y2="504">
          <stop offset="0%" stopColor={cores.douradoClaro} stopOpacity="0" />
          <stop offset="8%" stopColor={cores.branco} stopOpacity="0.95" />
          <stop offset="16%" stopColor={cores.douradoClaro} stopOpacity="0" />
          <animateTransform attributeName="gradientTransform" type="translate" from="0 -120" to="0 560" dur="5s" repeatCount="indefinite" />
        </linearGradient>
      </defs>

      <S.Linhas>
        {TRACOS.map((d, i) => (
          <path key={i} pathLength={1} d={d} />
        ))}
      </S.Linhas>

      {/* reflexo de luz que percorre as linhas depois de desenhadas */}
      <S.Reflexo stroke={`url(#${brilho})`} aria-hidden="true">
        {TRACOS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </S.Reflexo>
    </S.Svg>
  )
}

export default LogoIgreja
