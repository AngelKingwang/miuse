import { usePlayer } from '../context/PlayerContext'
import { useState, useRef } from 'react'
import './PlayQueue.css'

function PlayQueue() {
  const { 
    playlist, 
    currentIndex, 
    showQueue, 
    setShowQueue,
    playSongAtIndex,
    removeSong,
    reorderPlaylist
  } = usePlayer()

  const [dragIndex, setDragIndex] = useState(null)
  const [overIndex, setOverIndex] = useState(null)
  const dragItemRef = useRef(null)

  const handleDragStart = (e, index) => {
    setDragIndex(index)
    dragItemRef.current = index
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', index)
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setOverIndex(index)
  }

  const handleDragLeave = () => {
    setOverIndex(null)
  }

  const handleDrop = (e, dropIndex) => {
    e.preventDefault()
    if (dragIndex !== null && dragIndex !== dropIndex) {
      reorderPlaylist(dragIndex, dropIndex)
    }
    setDragIndex(null)
    setOverIndex(null)
  }

  const handleDragEnd = () => {
    setDragIndex(null)
    setOverIndex(null)
  }

  const handleTouchStart = (e, index) => {
    setDragIndex(index)
  }

  const handleTouchMove = (e, index) => {
    if (dragIndex === null) return
    const touch = e.touches[0]
    const element = document.elementFromPoint(touch.clientX, touch.clientY)
    const listItem = element?.closest('.queue-item')
    if (listItem) {
      const newIndex = parseInt(listItem.dataset.index)
      if (newIndex !== overIndex) {
        setOverIndex(newIndex)
      }
    }
  }

  const handleTouchEnd = () => {
    if (dragIndex !== null && overIndex !== null && dragIndex !== overIndex) {
      reorderPlaylist(dragIndex, overIndex)
    }
    setDragIndex(null)
    setOverIndex(null)
  }

  if (!showQueue) return null

  return (
    <div className="queue-mask" onClick={() => setShowQueue(false)}>
      <div className="queue-menu" onClick={(e) => e.stopPropagation()}>
        <header className="queue-header">
          <h3>循环播放队列(<em>{playlist.length}</em>首)</h3>
          <span className="close-btn" onClick={() => setShowQueue(false)}>关闭</span>
        </header>
        <ul className="queue-list">
          {playlist.map((song, index) => (
            <li 
              key={song.id}
              data-index={index}
              className={`queue-item ${index === currentIndex ? 'active' : ''} ${dragIndex === index ? 'dragging' : ''} ${overIndex === index ? 'drag-over' : ''}`}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              onTouchStart={(e) => handleTouchStart(e, index)}
              onTouchMove={(e) => handleTouchMove(e, index)}
              onTouchEnd={handleTouchEnd}
            >
              <div className="song-info" onClick={() => playSongAtIndex(index)}>
                <span className="song-title">{song.title}</span>
                <span className="song-artist"> - {song.artist}</span>
              </div>
              <div className="song-actions">
                <span 
                  className="drag-handle iconfont"
                  title="拖拽排序"
                >
                  &#xe625;
                </span>
                <span 
                  className="delete-btn iconfont"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeSong(index)
                  }}
                  title="删除"
                >
                  &#xe614;
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default PlayQueue
