# Evolith, habitat nativo para agentes de fronteira

[English](README.en.md) · **Português do Brasil**

Site de apresentação do Evolith, projeto de harness adaptativa para agentes de IA. Página única, bilíngue, com inglês como idioma principal e português no alternador. Tema escuro como identidade principal e tema claro como adaptação. Funciona em computador e celular.

## Acesse

Endereço publicado: https://evolith-roan.vercel.app

Para rodar localmente:

~~~bash
npm install
npm run dev
# http://localhost:3000
~~~

## O que tem dentro

| Seção | Descrição |
| --- | --- |
| Abertura | Apresentação do Evolith com a logo oficial, o anúncio do preview previsto para janeiro e fevereiro de 2027 e o convite para acompanhar. |
| Manifesto | Quatro frases sobre o problema: os modelos ficaram fortes, o espaço onde trabalham não acompanhou. |
| Trabalho ambicioso | Quatro domínios de uso, do trabalho de todo dia aos projetos grandes de software, robótica e pesquisa científica. |
| Espectro de modelos | Controle deslizante que mostra como o Evolith trata dos maiores modelos aos menores e abertos. |
| Nativo no núcleo, aberto nas bordas | Diagrama do que já vem embutido e de como ele se liga às ferramentas que a pessoa já usa. |
| Pilares | Memória, coordenação, segurança e evolução, cada um com diagrama próprio em estratos. |
| Nota de desenvolvimento | Menção ao desenvolvimento em Rust e à versão experimental em Blood em paralelo. |
| Perguntas frequentes | Quatro respostas diretas nos dois idiomas. |
| Fechamento | Convite final, assinatura do autor e contatos clicáveis. |

Os textos dos dois idiomas moram em `src/data/content.ts`. O português foi revisado como texto original, não como tradução do inglês.

## Identidade visual

Direção Eclipse Carmesim, escolhida pelo autor no Google Flow. A logo oficial é o disco osso cortado em estratos que vazam para fora do círculo, com uma faixa carmesim fina um pouco acima do centro. As ilustrações são diagramáticas e desenhadas, sem fotorrealismo.

| Cor | Uso |
| --- | --- |
| Preto ameixa `#120A10` | Fundo principal do tema escuro |
| Carmesim profundo `#8E2233` | Acento único, faixa da logo e realces |
| Cinza rosado `#B9A7AC` | Texto secundário |
| Osso `#EDE6DA` | Texto principal e planos da logo |

Nenhuma linha separa as seções. A divisão é feita por espaço, cor e pelos estratos do desenho.

## Stack

React 19, TypeScript e Vite, com Tailwind CSS 4. Animações de rolagem próprias, sem biblioteca de movimento. Ícones de contato em SVG desenhados no código. Deploy na Vercel a partir da pasta `dist`, conforme `vercel.json`.

## Verificação

~~~bash
npm run lint
npm run build
~~~

A checagem de tipos roda com `tsc --noEmit`. Os testes de conteúdo e lógica ficam em `src/data/content.test.ts` e `src/utils/logic.test.ts`.

## Estrutura

~~~text
.
├── index.html               entrada da página e metadados
├── public/                  arquivos servidos como estão
├── src/
│   ├── App.tsx              montagem das seções
│   ├── components/          abertura, manifesto, domínios, espectro, pilares, perguntas e rodapé
│   ├── config/brand.ts      logo oficial e cores em um ponto único
│   ├── data/content.ts      textos em inglês e português
│   ├── hooks/               ganchos de rolagem e movimento
│   ├── utils/               lógica e testes
│   ├── index.css            estilos e temas
│   └── main.tsx             ponto de entrada
├── vercel.json              configuração de deploy
└── vite.config.ts
~~~

## Licença e autor

Este repositório não possui arquivo de licença. O código está público para leitura e referência.

Criado por Kelvin Oliveira.

[LinkedIn](https://www.linkedin.com/in/kelvin-oliveira-code) · [GitHub](https://github.com/KelvinOliveiraCode) · [X](https://x.com/KelvinOlidev) · kelvinrebelosw@gmail.com
