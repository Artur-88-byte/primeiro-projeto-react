function Lista({ itens }) {
  return (
    <section className="list-section">
      <h2>O que estou aprendendo</h2>
      <ul>
        {itens.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default Lista