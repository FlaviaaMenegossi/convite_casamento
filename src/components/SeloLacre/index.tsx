import { useId, useMemo } from 'react'
import * as S from './styles'
import { cores } from '../../styles'
import { casamento } from '../../data/casamento'

// Contorno da cera: um círculo com pequenas ondas irregulares, como cera derramada.
const contornoCera = () => {
  const pontos: string[] = []
  const passos = 90
  for (let i = 0; i <= passos; i++) {
    const t = (i / passos) * Math.PI * 2
    const r = 54 + 1.8 * Math.sin(6 * t + 0.8) + 1.1 * Math.sin(11 * t + 2.1) + 0.7 * Math.sin(17 * t)
    pontos.push(`${(60 + r * Math.cos(t)).toFixed(2)} ${(60 + r * Math.sin(t)).toFixed(2)}`)
  }
  return `M${pontos.join(' L')} Z`
}

// Selo de lacre dourado com as iniciais do casal carimbadas no centro.
// O desenho em tons de cinza é um mapa de relevo (claro = mais alto); o filtro
// ilumina esse relevo com luz difusa e especular, dando o brilho metálico da cera.
const SeloLacre = () => {
  const id = useId()
  const contorno = useMemo(contornoCera, [])
  const g = (nome: string) => `${nome}-${id}`

  return (
    <S.Svg viewBox="0 0 120 120" aria-hidden>
      <defs>
        {/* cera em domo: mais alta no meio, caindo na borda */}
        <radialGradient id={g('domo')} cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor={cores.relevoTopo} />
          <stop offset="100%" stopColor={cores.relevoBase} />
        </radialGradient>

        {/* arco de baixo, da esquerda para a direita, para o texto curvo */}
        <path id={g('arco')} d="M 29,60 A 31,31 0 0,0 91,60" />

        <filter id={g('luz')} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="altura" />
          <feGaussianBlur in="altura" stdDeviation="0.55" result="relevo" />
          <feDiffuseLighting in="relevo" surfaceScale="3.2" diffuseConstant="1.05" lightingColor={cores.dourado} result="difusa">
            <feDistantLight azimuth="225" elevation="52" />
          </feDiffuseLighting>
          <feSpecularLighting in="relevo" surfaceScale="3.2" specularConstant="0.75" specularExponent="26" lightingColor={cores.douradoClaro} result="brilho">
            <feDistantLight azimuth="225" elevation="48" />
          </feSpecularLighting>
          <feFlood floodColor={cores.douradoEscuro} result="base" />
          {/* cor final = base escura + luz difusa + brilho, recortada no formato da cera */}
          <feComposite in="difusa" in2="base" operator="arithmetic" k1="0" k2="0.72" k3="0.3" k4="0" result="tom" />
          <feComposite in="tom" in2="brilho" operator="arithmetic" k1="0" k2="1" k3="0.6" k4="0" result="metal" />
          <feComposite in="metal" in2="SourceAlpha" operator="in" />
        </filter>
      </defs>

      <g filter={`url(#${g('luz')})`}>
        <path d={contorno} fill={`url(#${g('domo')})`} />
        {/* beirada levantada e centro carimbado (mais baixo) */}
        <circle cx="60" cy="60" r="42" fill={cores.relevoBeira} />
        <circle cx="60" cy="60" r="38.5" fill={cores.relevoFundo} />
        {/* anel fino em relevo */}
        <circle cx="60" cy="60" r="35.5" fill="none" stroke={cores.relevoTopo} strokeWidth="0.9" />

        {/* monograma: as duas iniciais entrelaçadas, em alto-relevo */}
        <S.Monograma x="53" y="58" fill={cores.relevoTopo}>
          {casamento.noiva[0]}
        </S.Monograma>
        <S.Monograma x="67" y="69" fill={cores.relevoTopo}>
          {casamento.noivo[0]}
        </S.Monograma>

        {/* nomes seguindo a curva de baixo do anel */}
        <S.Curva fill={cores.relevoTopo}>
          <textPath href={`#${g('arco')}`} startOffset="50%">
            {`${casamento.noiva} & ${casamento.noivo}`}
          </textPath>
        </S.Curva>
      </g>
    </S.Svg>
  )
}

export default SeloLacre
