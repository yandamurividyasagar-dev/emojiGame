import './index.css'

const WinOrLoseCard = props => {
  const {score, totalScore, onPlayAgain} = props
  const isWon = score === totalScore

  return (
    <div className="result-card">
      <div className="result-text">
        <h1>{isWon ? 'You Won' : 'You Lose'}</h1>
        <p>Best Score</p>
        <p className="score-text">
          {score}/{totalScore}
        </p>
        <button type="button" onClick={onPlayAgain} className="play-again-btn">
          Play Again
        </button>
      </div>

      <img
        src={
          isWon
            ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
        }
        alt="win or lose"
        className="result-img"
      />
    </div>
  )
}

export default WinOrLoseCard
