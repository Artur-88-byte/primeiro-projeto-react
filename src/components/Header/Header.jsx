function Header({ titulo, subtitulo }) {
  return (
    <header>
      <div className="container">
        <h1>{titulo}</h1>
        <p>{subtitulo}</p>
      </div>
    </header>
  )
}

export default Header