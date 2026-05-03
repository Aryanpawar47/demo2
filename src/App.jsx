import './App.css'

function App() {
  return (
    <>
      {/* Navbar */}
      <header className="navbar">
        <h2 className="logo">SportX</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#matches">Matches</a>
          <a href="#teams">Teams</a>
          <a href="#news">News</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <h1>Feel The Game Energy</h1>
          <p>
            Live scores, match updates, top players and exciting tournaments.
          </p>
          <button>Watch Live</button>
        </div>
      </section>

      {/* Matches */}
      <section className="matches" id="matches">
        <h2>Live Matches</h2>

        <div className="cards">
          <div className="card">
            <h3>Football</h3>
            <p>Barcelona vs Madrid</p>
            <span>2 - 1</span>
          </div>

          <div className="card">
            <h3>Cricket</h3>
            <p>India vs Australia</p>
            <span>184/4</span>
          </div>

          <div className="card">
            <h3>Basketball</h3>
            <p>Lakers vs Bulls</p>
            <span>98 - 95</span>
          </div>
        </div>
      </section>

      {/* Teams */}
      <section className="teams" id="teams">
        <h2>Top Teams</h2>

        <div className="cards">
          <div className="card">
            <h3>Manchester City</h3>
            <p>Premier League Kings</p>
          </div>

          <div className="card">
            <h3>India Cricket</h3>
            <p>Top Ranked Team</p>
          </div>

          <div className="card">
            <h3>LA Lakers</h3>
            <p>NBA Legends</p>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="news" id="news">
        <h2>Latest Sports News</h2>
        <p>
          Get trending updates, transfer news, match highlights and stats.
        </p>
        <button>Read News</button>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Join SportX</h2>
        <p>Email: support@sportx.com</p>
        <p>Phone: +91 9876543210</p>
        <button>Subscribe</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 SportX. All Rights Reserved.</p>
      </footer>
    </>
  )
}

export default App