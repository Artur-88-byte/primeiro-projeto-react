import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import Card from '../Card/Card'
import Lista from '../Lista/Lista'

function App() {
  const assuntos = [
    'Criar componentes funcionais',
    'Passar informações usando props',
    'Organizar o projeto em pastas',
    'Renderizar listas usando map() e key',
  ]

  return (
    <>
      <Header
        titulo="Meu primeiro projeto React"
        subtitulo="Aprendendo a construir interfaces com componentes."
      />

      <main className="container">
        <section className="intro">
          <h2>Bem-vindo!</h2>
          <p>
            Este projeto foi desenvolvido com React e Vite. A interface foi
            dividida em componentes reutilizáveis para deixar o código mais
            organizado e fácil de manter.
          </p>
        </section>

        <section className="cards" aria-label="Conceitos do React">
          <Card
            icone="🧩"
            titulo="Componentes"
            descricao="Dividem a interface em partes pequenas, organizadas e reutilizáveis."
          />
          <Card
            icone="📦"
            titulo="Props"
            descricao="Permitem enviar dados de um componente pai para um componente filho."
          />
          <Card
            icone="🔁"
            titulo="Listas"
            descricao="O método map() transforma cada item de um array em elementos na tela."
          />
        </section>

        <Lista itens={assuntos} />
      </main>

      <Footer texto="Projeto desenvolvido para praticar React — 2026." />
    </>
  )
}

export default App