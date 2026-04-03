import { usePlayer } from '../context/PlayerContext'
import ProgressBar from './ProgressBar'
import './PlayerPage.css'

function PlayerPage() {
  const { 
    currentSong, 
    isPlaying, 
    togglePlay, 
    playNext, 
    playPrev,
    setShowQueue
  } = usePlayer()

  if (!currentSong) return null

  return (
    <div className="player-page">
      <header className="player-header">
        <h2>
          <span className="iconfont back-icon">&#xe61d;</span>
          <span className="song-name">{currentSong.title}</span>
          <span className="iconfont share-icon">&#xe65a;</span>
        </h2>
        <p className="artist">{currentSong.artist}</p>
        <p className="quality">
          <span>高品</span>
          <span>音效</span>
        </p>
      </header>
      
      <section className="lyric-area">
        <div className="cover-container">
          <img 
            src={currentSong.cover} 
            alt={currentSong.title}
            className={`cover ${isPlaying ? 'rotating' : ''}`}
          />
        </div>
      </section>
      
      <footer className="player-footer">
        <ProgressBar />
        <section className="play-controls">
          <span className="iconfont mode-btn">&#xe605;</span>
          <p className="main-controls">
            <span 
              className="iconfont prev-btn"
              onClick={playPrev}
            >
              &#xe641;
            </span>
            <span 
              className="iconfont play-btn"
              onClick={togglePlay}
            >
              {isPlaying ? '&#xe604;' : '&#xe603;'}
            </span>
            <span 
              className="iconfont next-btn"
              onClick={playNext}
            >
              &#xe600;
            </span>
          </p>
          <span 
            className="iconfont queue-btn"
            onClick={() => setShowQueue(true)}
          >
            &#xe602;
          </span>
        </section>
      </footer>
    </div>
  )
}

export default PlayerPage
