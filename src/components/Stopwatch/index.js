// Write your code here
// Write your code here
import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {
    timeElapsedInSeconds: 0,
    isRunning: false,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onStart = () => {
    const {isRunning} = this.state
    if (!isRunning) {
      this.timerId = setInterval(this.tick, 1000)
      this.setState({isRunning: true})
    }
  }

  onStop = () => {
    clearInterval(this.timerId)
    this.setState({isRunning: false})
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({timeElapsedInSeconds: 0, isRunning: false})
  }

  tick = () => {
    this.setState(prevState => ({
      timeElapsedInSeconds: prevState.timeElapsedInSeconds + 1,
    }))
  }

  renderSeconds = () => {
    const {timeElapsedInSeconds} = this.state
    const seconds = Math.floor(timeElapsedInSeconds % 60)
    return seconds > 9 ? seconds : `0${seconds}`
  }

  renderMinutes = () => {
    const {timeElapsedInSeconds} = this.state
    const minutes = Math.floor(timeElapsedInSeconds / 60)
    return minutes > 9 ? minutes : `0${minutes}`
  }

  render() {
    return (
      <div className="stopwatch-app">
        <h1 className="title">Stopwatch</h1>
        <div className="stopwatch-card">
          <div className="timer-header">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              alt="stopwatch"
              className="timer-icon"
            />
            <p className="timer-label">Timer</p>
          </div>
          <h1 className="time-display">
            {this.renderMinutes()}:{this.renderSeconds()}
          </h1>
          <div className="buttons-container">
            <button className="btn start" onClick={this.onStart}>
              Start
            </button>
            <button className="btn stop" onClick={this.onStop}>
              Stop
            </button>
            <button className="btn reset" onClick={this.onReset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
