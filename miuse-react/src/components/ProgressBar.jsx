import { usePlayer } from '../context/PlayerContext'
import { useState, useRef, useCallback } from 'react'
import './ProgressBar.css'

function ProgressBar() {
  const { currentTime, duration, seekTo, formatTime } = usePlayer()
  const [isDragging, setIsDragging] = useState(false)
  const [dragTime, setDragTime] = useState(0)
  const progressRef = useRef(null)

  const progress = duration > 0 ? (isDragging ? dragTime : currentTime) / duration : 0

  const calculateTime = useCallback((e) => {
    if (!progressRef.current || duration === 0) return 0
    const rect = progressRef.current.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(1, x / rect.width))
    return percentage * duration
  }, [duration])

  const handleMouseDown = useCallback((e) => {
    setIsDragging(true)
    setDragTime(calculateTime(e))
  }, [calculateTime])

  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      setDragTime(calculateTime(e))
    }
  }, [isDragging, calculateTime])

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      seekTo(dragTime)
      setIsDragging(false)
    }
  }, [isDragging, dragTime, seekTo])

  const handleClick = useCallback((e) => {
    const time = calculateTime(e)
    seekTo(time)
  }, [calculateTime, seekTo])

  return (
    <div className="progress-container">
      <span className="time">{formatTime(isDragging ? dragTime : currentTime)}</span>
      <div 
        className="progress-bar"
        ref={progressRef}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
      >
        <div className="progress-track">
          <div 
            className="progress-fill"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div 
          className="progress-thumb"
          style={{ left: `${progress * 100}%` }}
        />
      </div>
      <span className="time">{formatTime(duration)}</span>
    </div>
  )
}

export default ProgressBar
