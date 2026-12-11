import * as S from './styles'
import type { Cor } from '../../styles'

const caminhos = {
  coracao: 'M12 20.5s-7.5-4.6-9.6-9.2C.9 7.6 3.4 4 7 4c2.1 0 3.6 1.1 5 3 1.4-1.9 2.9-3 5-3 3.6 0 6.1 3.6 4.6 7.3-2.1 4.6-9.6 9.2-9.6 9.2z',
  taca: 'M7 3h10l-.6 6.5a4.4 4.4 0 01-8.8 0zM12 14v6.5M8 21h8M7.4 7.5h9.2',
  sol: 'M12 8a4 4 0 110 8 4 4 0 010-8zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
  aviao: 'M21 4L3 11l6.5 2.5L12 20l3-6 6-10zM9.5 13.5L21 4',
  folha: 'M4.5 19.5C4.5 10.5 10 4.5 20 4c-.5 10-6.5 15.5-15.5 15.5zM4.5 19.5l9-9',
  xicara: 'M4 9h12v4.5A5.5 5.5 0 0110.5 19h-1A5.5 5.5 0 014 13.5zM16 10.5h1.5a2.5 2.5 0 010 5H16M8 3.5v2.5M12 3.5v2.5M3 21h15',
  cama: 'M3 19v-8h18v8M3 15h18M6 11V8.5c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5V11',
  agenda: 'M4 6h16v14H4zM4 10h16M8 3.5V7M16 3.5V7',
  relogio: 'M12 3a9 9 0 110 18 9 9 0 010-18zM12 7.5V12l3 2',
  local: 'M12 21.5s7-6.4 7-11.8a7 7 0 10-14 0c0 5.4 7 11.8 7 11.8zM12 12.5a2.8 2.8 0 110-5.6 2.8 2.8 0 010 5.6z',
  igreja: 'M12 2.5v4M10 4.5h4M6 21V11l6-4.5 6 4.5v10M3 21h18M10 21v-4a2 2 0 014 0v4',
  sacola: 'M5 8h14l-1.2 12.5H6.2zM9 8V6.5a3 3 0 016 0V8',
  fechar: 'M6 6l12 12M18 6L6 18',
  mais: 'M12 5v14M5 12h14',
  menos: 'M5 12h14',
  seta: 'M5 12h14M13 6l6 6-6 6',
  telefone: 'M5 3.5h3.5l1.5 4.5-2 1.3a11 11 0 005.7 5.7l1.3-2 4.5 1.5V18a2.5 2.5 0 01-2.5 2.5A15.5 15.5 0 012.5 6 2.5 2.5 0 015 3.5z',
  check: 'M4.5 12.5l5 5L20 7',
  presente: 'M4 11h16v9.5H4zM3 7.5h18V11H3zM12 7.5v13M12 7.5C10.5 4 6.5 3.5 6.5 5.8S10 7.5 12 7.5zM12 7.5c1.5-3.5 5.5-4 5.5-1.7S14 7.5 12 7.5z'
}

export type NomeIcone = keyof typeof caminhos

type Props = {
  nome: NomeIcone
  size?: number
  cor?: Cor
  titulo?: string
}

const Icone = ({ nome, size = 22, cor, titulo }: Props) => (
  <S.Svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    cor={cor}
    aria-hidden={titulo ? undefined : true}
    role={titulo ? 'img' : undefined}
  >
    {titulo && <title>{titulo}</title>}
    <path d={caminhos[nome]} />
  </S.Svg>
)

export default Icone
