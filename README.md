# Flavia & Vinicius · Convite de casamento digital

Convite de casamento feito para a web, com abertura animada em forma de envelope e confirmação de presença que chega direto numa planilha do Google.

**[Ver o convite no ar →](https://convite-flavia-vinicius.vercel.app)**

![Envelope de abertura do convite, com a foto do casal na aba e o selo de cera dourado](docs/imagens/envelope.jpg)

---

## O projeto

A ideia era trocar o convite impresso por um site que o convidado abre no celular e que **parece um convite de verdade**: um envelope com selo de cera, que se abre com um toque e revela o casal.

Tudo foi pensado para ser delicado, combinando com a ocasião. Nada de efeitos chamativos: cada movimento acompanha um objeto (o selo afunda, a luz sobe pelas bordas da aba, o envelope desce), e as fotos aparecem nas cores naturais da sessão do casal no pôr do sol.

O projeto nasceu como peça de portfólio, mas funciona de ponta a ponta: está publicado e as confirmações de presença ficam gravadas numa planilha de verdade.

## A abertura

| Computador | Celular |
| --- | --- |
| ![Envelope fechado no computador](docs/imagens/envelope.jpg) | <img src="docs/imagens/celular-envelope.jpg" alt="Envelope fechado no celular" width="260"> |

1. **O envelope fechado** mostra uma foto na aba e outra no corpo, com tratamento leve de cor.
2. **O selo de cera** é desenhado em SVG, com o monograma **F V** e os nomes em curva. O relevo metálico vem de filtros de iluminação do próprio SVG (`feDiffuseLighting` e `feSpecularLighting`), sem nenhuma imagem.
3. **Ao tocar no selo**, ele afunda, ganha um halo suave e uma luz sobe pelas bordas da aba até os cantos.
4. **A aba abre** levando o selo junto, e o envelope desce devagar.
5. **Revela o casal** em tela cheia, com pétalas caindo e o botão "Abrir convite".

![Foto do casal revelada depois que o envelope abre](docs/imagens/revelacao.jpg)

## O convite

![Capa do convite com os nomes do casal e a data](docs/imagens/capa.jpg)

- **Data que se renova sozinha:** o casamento é sempre em 12/12. Quando o dia passa, o convite muda para o ano seguinte, sem ninguém precisar editar nada.
- **Contagem regressiva** até a cerimônia.
- **Versículo** escolhido pelo casal (Salmos 126.3).
- **Locais da cerimônia e da recepção**, com link para o mapa e para adicionar à agenda.
- **Emblema da igreja** desenhado em SVG a partir de uma foto da fachada da Igreja Matriz de Nossa Senhora do Ó. Ele se desenha traço a traço quando aparece na tela.
- **Lista de presentes** com carrinho.
- **Animações ao rolar a página**, e a abertura e o emblema respeitam a preferência do sistema por menos movimento (`prefers-reduced-motion`).

## Confirmação de presença

![Formulário de confirmação de presença](docs/imagens/confirmacao.jpg)

O convidado informa nome, WhatsApp, quantas pessoas vão e deixa um recado. Ao enviar:

1. o site manda a resposta para um **App da Web do Google Apps Script**;
2. o script grava **uma linha por confirmação** na planilha do casal (data, nome, telefone, presença, pessoas e mensagem);
3. o convidado vê a tela "Presença confirmada" e pode alterar a resposta depois.

O código do script está em [`docs/planilha-rsvp.gs`](docs/planilha-rsvp.gs). O endereço da planilha fica numa variável de ambiente, fora do repositório; sem ela, o envio é só simulado.

## Fácil de reaproveitar

Nomes, data, locais, horários e textos ficam num único arquivo, [`src/data/casamento.ts`](src/data/casamento.ts). Para fazer o convite de outro casal, basta trocar esse arquivo e as fotos.

## Tecnologias

- **React 19** com **TypeScript**
- **Vite** para desenvolvimento e build
- **styled-components** para todos os estilos, com cores e tamanhos de tela centralizados em [`src/styles.ts`](src/styles.ts)
- **Redux Toolkit** para o carrinho da lista de presentes
- **React Router** para as páginas do convite e da lista de presentes
- **SVG** para o selo de cera, o emblema da igreja e as animações de traço
- **Google Apps Script + Google Planilhas** para as confirmações
- **Vercel** para a publicação, atualizada automaticamente a cada envio para o GitHub

## Organização do código

```
src/
├── assets/images/   fotos otimizadas do casal
├── components/      cada componente tem index.tsx e styles.ts
├── data/            dados do casamento
├── pages/           o convite e a lista de presentes
├── services/        envio das confirmações e dados da lista de presentes
├── store/           Redux (carrinho)
└── utils/           datas (ano automático, contagem) e efeitos de rolagem
docs/
├── planilha-rsvp.gs script da planilha de confirmações
└── imagens/         capturas usadas neste README
```

