export type Confirmacao = {
  nome: string
  telefone: string
  presenca: 'sim' | 'nao'
  pessoas: number
  mensagem: string
}

// Endereço do App da Web do Google Apps Script ligado à planilha (ver docs/planilha-rsvp.gs).
const URL_PLANILHA = import.meta.env.VITE_URL_PLANILHA as string | undefined

// Envia a confirmação para a planilha. Sem endereço configurado, só simula o envio.
// O corpo vai como text/plain e em modo no-cors: o Apps Script não responde ao
// pré-voo de CORS, então o navegador não deixa ler a resposta, só confirma a entrega.
export const enviarConfirmacao = async (dados: Confirmacao) => {
  if (!URL_PLANILHA) {
    await new Promise((resolve) => setTimeout(resolve, 600))
    return
  }
  await fetch(URL_PLANILHA, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(dados)
  })
}
