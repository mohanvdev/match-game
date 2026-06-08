import {Component} from 'react'
import Navbar from '../Navbar'
import TabItem from '../TabItem'
import ImageItem from '../ImageItem'
import './index.css'

class MatchGame extends Component {
  constructor(props) {
    super(props)
    this.state = {
      tabsList: props.tabsList,
      imagesList: props.imagesList,
      activeTabId: props.tabsList[0].tabId,
      activeGameImage: props.imagesList[0].imageUrl,
      score: 0,
      timer: 60,
      isGameOver: false,
    }
  }

  componentDidMount() {
    this.startTimer()
  }

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  startTimer = () => {
    this.intervalId = setInterval(() => {
      this.setState(prevState => {
        if (prevState.timer === 1) {
          clearInterval(this.intervalId)

          return {
            timer: 0,
            isGameOver: true,
          }
        }
        return {
          timer: prevState.timer - 1,
        }
      })
    }, 1000)
  }

  onClickPlayAgain = () => {
    this.setState({
      score: 0,
      timer: 60,
      isGameOver: false,
    })
    this.startTimer()
  }

  checkForMatch = imageUrl => {
    const {activeGameImage, imagesList} = this.state
    const randomIndex = Math.floor(Math.random() * imagesList.length)
    const nextGameImage = imagesList[randomIndex].imageUrl

    if (imageUrl === activeGameImage) {
      this.setState(prevState => ({
        score: prevState.score + 1,
        activeGameImage: nextGameImage,
      }))
    } else {
      clearInterval(this.intervalId)
      this.setState({isGameOver: true})
    }
  }

  updateActiveTabId = tabId => {
    this.setState({activeTabId: tabId})
  }

  render() {
    const {
      tabsList,
      imagesList,
      activeTabId,
      activeGameImage,
      score,
      timer,
      isGameOver,
    } = this.state

    const filteredImagesList = imagesList.filter(
      eachImage => activeTabId === eachImage.category,
    )

    return (
      <div className="app-container">
        <Navbar score={score} timer={timer} />
        <div className="match-game-container">
          {!isGameOver && (
            <div className="match-game-info-container">
              <img src={activeGameImage} alt="match" className="game-image" />
              <ul className="tabs-list-container">
                {tabsList.map(eachTab => (
                  <TabItem
                    key={eachTab.tabId}
                    tabsDetails={eachTab}
                    updateActiveTabId={this.updateActiveTabId}
                    isActive={eachTab.tabId === activeTabId}
                  />
                ))}
              </ul>
              <ul className="images-list-container">
                {filteredImagesList.map(eachImage => (
                  <ImageItem
                    key={eachImage.id}
                    imageDetails={eachImage}
                    checkForMatch={this.checkForMatch}
                  />
                ))}
              </ul>
            </div>
          )}
          {isGameOver && (
            <div className="game-over-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
                alt="trophy"
                className="trophy-image"
              />
              <p className="your-score">YOUR SCORE</p>
              <p className="score-styles">{score}</p>
              <button
                type="button"
                className="play-again-button"
                onClick={this.onClickPlayAgain}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
                  alt="reset"
                  className="reset-icon"
                />
                <p className="play-again-context">Play Again</p>
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }
}

export default MatchGame
