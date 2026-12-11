/**
 * Recebe as confirmações de presença do convite e grava uma linha por resposta.
 * Cole este código em Extensões > Apps Script da planilha e publique como
 * "App da Web" (Executar como: eu; Quem pode acessar: qualquer pessoa).
 */
const CABECALHO = ['Data', 'Nome', 'Telefone', 'Presença', 'Pessoas', 'Mensagem']

function doPost(e) {
  const trava = LockService.getScriptLock()
  trava.waitLock(10000)
  try {
    const dados = JSON.parse(e.postData.contents)
    const texto = (valor, max) => String(valor || '').slice(0, max)
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    if (aba.getLastRow() === 0) {
      aba.appendRow(CABECALHO)
      aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold')
      aba.setFrozenRows(1)
    }
    aba.appendRow([
      new Date(),
      texto(dados.nome, 120),
      // o apóstrofo impede a planilha de tratar o telefone como número
      "'" + texto(dados.telefone, 30),
      dados.presenca === 'sim' ? 'Vai' : 'Não vai',
      dados.presenca === 'sim' ? Math.min(Math.max(Number(dados.pessoas) || 1, 1), 10) : 0,
      texto(dados.mensagem, 1000)
    ])
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON)
  } catch (erro) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON)
  } finally {
    trava.releaseLock()
  }
}
