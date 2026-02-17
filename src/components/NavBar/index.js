import './index.css'

const NavBar = props => {
  const {score, topScore, isGameOver} = props

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
          className="logo"
        />
        <h1 className="title">Emoji Game</h1>
      </div>

      {!isGameOver && (
        <div className="nav-right">
          <p>Score: {score}</p>
          <p>Top Score: {topScore}</p>
        </div>
      )}
    </nav>
  )
}

export default NavBar
