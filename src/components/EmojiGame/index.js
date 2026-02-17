import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    score: 0,
    topScore: 0,
    clickedEmojis: [],
    isGameOver: false,
  }

  onClickEmoji = id => {
    const {clickedEmojis, score, topScore} = this.state
    const {emojisList} = this.props

    if (clickedEmojis.includes(id)) {
      this.setState({
        isGameOver: true,
        topScore: Math.max(score, topScore),
      })
    } else {
      const newScore = score + 1
      const newClicked = [...clickedEmojis, id]

      if (newScore === emojisList.length) {
        this.setState({
          score: newScore,
          clickedEmojis: newClicked,
          isGameOver: true,
          topScore: Math.max(newScore, topScore),
        })
      } else {
        this.setState({
          score: newScore,
          clickedEmojis: newClicked,
        })
      }
    }
  }

  onPlayAgain = () => {
    this.setState({
      score: 0,
      clickedEmojis: [],
      isGameOver: false,
    })
  }

  getShuffledEmojis = () => {
    const {emojisList} = this.props
    return [...emojisList].sort(() => Math.random() - 0.5)
  }

  renderGameView = () => {
    const shuffled = this.getShuffledEmojis()

    return (
      <ul className="emoji-list">
        {shuffled.map(each => (
          <EmojiCard
            key={each.id}
            emojiDetails={each}
            onClickEmoji={this.onClickEmoji}
          />
        ))}
      </ul>
    )
  }

  render() {
    const {score, topScore, isGameOver} = this.state
    const {emojisList} = this.props

    return (
      <div className="emoji-game-container">
        <NavBar score={score} topScore={topScore} isGameOver={isGameOver} />
        {isGameOver ? (
          <WinOrLoseCard
            score={score}
            totalScore={emojisList.length}
            onPlayAgain={this.onPlayAgain}
          />
        ) : (
          this.renderGameView()
        )}
      </div>
    )
  }
}

export default EmojiGame
