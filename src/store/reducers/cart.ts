import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Presente } from '../../services/api'

export type ItemCarrinho = Presente & { quantidade: number }

type CartState = {
  itens: ItemCarrinho[]
  isOpen: boolean
}

const initialState: CartState = {
  itens: [],
  isOpen: false
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Presente>) => {
      const item = state.itens.find((i) => i.id === action.payload.id)
      if (item) item.quantidade += 1
      else state.itens.push({ ...action.payload, quantidade: 1 })
      state.isOpen = true
    },
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((i) => i.id !== action.payload)
    },
    alterarQuantidade: (state, action: PayloadAction<{ id: number; quantidade: number }>) => {
      const item = state.itens.find((i) => i.id === action.payload.id)
      if (!item) return
      if (action.payload.quantidade <= 0) {
        state.itens = state.itens.filter((i) => i.id !== action.payload.id)
      } else {
        item.quantidade = action.payload.quantidade
      }
    },
    abrir: (state) => {
      state.isOpen = true
    },
    fechar: (state) => {
      state.isOpen = false
    },
    limpar: (state) => {
      state.itens = []
    }
  }
})

export const { adicionar, remover, alterarQuantidade, abrir, fechar, limpar } = cartSlice.actions
export default cartSlice.reducer
