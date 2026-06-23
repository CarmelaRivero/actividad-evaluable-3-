import './App.css'

function App() {
  return (
    <div>

      <header className="header">
        <h1>Explora San Juan</h1>

        <nav>
          <a href="#">Inicio</a>
          <a href="#">Blog</a>
          <a href="#">Contacto</a>
        </nav>
      </header>

      <section className="hero">

        <h2>Bienvenido a Explora San Juan</h2>

        <p>
          Descubrí los mejores lugares turísticos,
          naturaleza, aventura e historia.
        </p>

        <button>
          Explorar Blog
        </button>

      </section>

      <section className="cards">

        <div className="card">
          <h3>Observatorio Félix Aguilar</h3>
          <p>Barreal, Calingasta</p>
        </div>

        <div className="card">
          <h3>Dique de Ullum</h3>
          <p>Ullum</p>
        </div>

        <div className="card">
          <h3>Ischigualasto</h3>
          <p>Valle Fértil</p>
        </div>

      </section>

      <footer className="footer">
        Explora San Juan - 2026
      </footer>

    </div>
  )
}

export default App
