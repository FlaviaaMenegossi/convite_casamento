import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import type { NomeIcone } from '../components/Icone'

export type Presente = {
  id: number
  titulo: string
  descricao: string
  preco: number
  categoria: 'Lua de mel' | 'Nossa casa'
  icone: NomeIcone
}

// Dados de demonstração. Para usar um back-end real, troque fakeBaseQuery
// por fetchBaseQuery({ baseUrl }) e o queryFn por query: () => 'presentes'.
const presentes: Presente[] = [
  { id: 1, titulo: 'Jantar à luz de velas', descricao: 'Nossa primeira noite da lua de mel, com vista para o mar.', preco: 280, categoria: 'Lua de mel', icone: 'taca' },
  { id: 2, titulo: 'Passeio de barco ao pôr do sol', descricao: 'Duas horas navegando até o sol se pôr.', preco: 350, categoria: 'Lua de mel', icone: 'sol' },
  { id: 3, titulo: 'Cota das passagens', descricao: 'Ajude a gente a chegar ao destino dos sonhos.', preco: 800, categoria: 'Lua de mel', icone: 'aviao' },
  { id: 4, titulo: 'Quarto com vista', descricao: 'Um upgrade para acordar olhando o oceano.', preco: 520, categoria: 'Lua de mel', icone: 'coracao' },
  { id: 5, titulo: 'Uma oliveira para o jardim', descricao: 'A primeira árvore da nossa casa nova.', preco: 190, categoria: 'Nossa casa', icone: 'folha' },
  { id: 6, titulo: 'Cafeteira espresso', descricao: 'Para os cafés de domingo, que viraram tradição.', preco: 1150, categoria: 'Nossa casa', icone: 'xicara' },
  { id: 7, titulo: 'Jogo de cama 400 fios', descricao: 'Algodão egípcio, para noites tranquilas.', preco: 460, categoria: 'Nossa casa', icone: 'cama' },
  { id: 8, titulo: 'Taças de cristal', descricao: 'Para brindar cada conquista a dois.', preco: 310, categoria: 'Nossa casa', icone: 'taca' }
]

const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getPresentes: builder.query<Presente[], void>({
      queryFn: async () => {
        await esperar(350)
        return { data: presentes }
      }
    })
  })
})

export const { useGetPresentesQuery } = api

export const formatarPreco = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
