import './index.css'

const Navbar = props => {
  const {score, timer} = props

  return (
    <div className="navbar-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
        alt="website logo"
        className="navbar-logo"
      />
      <ul className="score-timer-container">
        <p className="score-text">
          Score: <span className="st-styles">{score}</span>
        </p>
        <li className="timer-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
            alt="timer"
            className="timer-logo"
          />
        </li>
        <li>
          <p className="st-styles">{timer} sec</p>
        </li>
      </ul>
    </div>
  )
}

export default Navbar
