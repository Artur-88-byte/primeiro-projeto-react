# Meu primeiro projeto React

Projeto desenvolvido com **React** e **Vite** para praticar componentes funcionais, props, organização de pastas e renderização de listas.

## Tecnologias
- React
- Vite
- JavaScript
- HTML e CSS

## Como executar

1. Instale o [Node.js](https://nodejs.org/).
2. Baixe ou clone este repositório.
3. Abra o terminal na pasta do projeto.
4. Execute:

```bash
npm install
npm run dev
```

5. Abra no navegador o endereço local mostrado pelo Vite.

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura de pastas

```text
src/
├── components/
│   ├── App/
│   │   └── App.jsx
│   ├── Card/
│   │   └── Card.jsx
│   ├── Footer/
│   │   └── Footer.jsx
│   ├── Header/
│   │   └── Header.jsx
│   └── Lista/
│       └── Lista.jsx
├── main.jsx
└── styles.css
```

## Componentes criados

- **Header:** exibe o título e o subtítulo da página.
- **Card:** apresenta um conceito com ícone, título e descrição.
- **Lista:** recebe um array por props e usa `map()` para renderizar os itens. Cada item recebe uma `key` para ajudar o React a identificar os elementos.
- **Footer:** exibe o rodapé.
- **App:** reúne os componentes e organiza a tela.

## Abordagem imperativa e declarativa

Na programação **imperativa**, descrevemos passo a passo como o navegador deve alterar a página. Por exemplo, podemos selecionar um elemento HTML e mudar seu conteúdo usando JavaScript.

Na programação **declarativa**, descrevemos como a interface deve aparecer de acordo com os dados. O React utiliza essa abordagem: escrevemos componentes que representam o resultado esperado, e o React atualiza a interface quando os dados mudam.

## O que é Virtual DOM?

O **Virtual DOM** é uma representação leve da estrutura da interface mantida pelo React. Quando algo muda, o React compara a nova representação com a anterior e calcula quais alterações precisam ser aplicadas ao DOM real. Isso ajuda a atualizar a interface de forma eficiente.

## Repositório

https://github.com/Artur-88-byte/primeiro-projeto-react
