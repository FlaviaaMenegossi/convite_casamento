import { useMemo, type CSSProperties } from 'react'
import * as S from './styles'
import type { Cor } from '../../styles'

type Props = {
  tipo?: S.TipoParticula
  quantidade?: number
  cor?: Cor
  zIndex?: number
  semente?: number
}

const FOLHA = 'M0 6 C4 0 14 0 20 6 C14 12 4 12 0 6Z'
const ESTRELA = 'M6 0 L7.2 4.8 L12 6 L7.2 7.2 L6 12 L4.8 7.2 L0 6 L4.8 4.8Z'

// Gerador pseudoaleatório com semente: as partículas ficam iguais a cada render.
const aleatorio = (semente: number) => {
  let s = semente
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const Particulas = ({ tipo = 'folhas', quantidade = 18, cor = 'dourado', zIndex = 1, semente = 7 }: Props) => {
  const itens = useMemo(() => {
    const r = aleatorio(semente)
    return Array.from({ length: quantidade }, () => ({
      x: r() * 100,
      y: r() * 100,
      tamanho: tipo === 'brilhos' ? 3 + r() * 7 : 10 + r() * 14,
      duracao: tipo === 'brilhos' ? 6 + r() * 8 : 11 + r() * 12,
      atraso: -r() * 20,
      deriva: 20 + r() * 60,
      giro: 180 + r() * 540,
      opacidade: 0.45 + r() * 0.5,
      estrela: r() > 0.6
    }))
  }, [quantidade, semente, tipo])

  return (
    <S.Camada zIndex={zIndex} aria-hidden>
      {itens.map((p, i) => (
        <S.Particula
          key={i}
          tipo={tipo}
          style={{
            left: `${p.x}%`,
            top: tipo === 'brilhos' ? `${p.y}%` : undefined,
            animationDuration: `${p.duracao}s`,
            animationDelay: `${p.atraso}s`
          }}
        >
          <S.Balanco
            tipo={tipo}
            cor={cor}
            style={
              {
                '--deriva': `${p.deriva}px`,
                '--giro': `${p.giro}deg`,
                '--opacidade': p.opacidade,
                width: p.tamanho,
                height: tipo === 'brilhos' ? p.tamanho : p.tamanho * 0.6,
                animationDuration: `${p.duracao / 3}s`,
                animationDelay: `${p.atraso}s`
              } as CSSProperties
            }
          >
            {tipo === 'folhas' && (
              <svg viewBox="0 0 20 12">
                <path d={FOLHA} />
              </svg>
            )}
            {tipo === 'brilhos' && p.estrela && (
              <svg viewBox="0 0 12 12">
                <path d={ESTRELA} />
              </svg>
            )}
          </S.Balanco>
        </S.Particula>
      ))}
    </S.Camada>
  )
}

export default Particulas
