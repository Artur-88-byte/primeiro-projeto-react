function Card({ icone, titulo, descricao }) {
  return (
    <article className="card">
      <span className="icon" aria-hidden="true">{icone}</span>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
    </article>
  )
}

export default Card