import { usePlayer } from '../context/PlayerContext'
import './PlayerBar.css'

function PlayerBar() {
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
    <footer className="footer">
      <section className="songName">
        <img src={currentSong.cover} alt={currentSong.title} />
        <p>
          <span>{currentSong.title}</span>
          <em>{currentSong.artist}</em>
        </p>
      </section>
      <section className="songBtn">
        <span 
          className="iconfont play-btn"
          onClick={playPrev}
          title="上一首"
        >
          &#xe641;
        </span>
        <span 
          className={`iconfont ${isPlaying ? 'playing' : ''}`}
          onClick={togglePlay}
          title={isPlaying ? '暂停' : '播放'}
        >
          {isPlaying ? '&#xe604;' : '&#xe603;'}
        </span>
        <span 
          className="iconfont nextSong"
          onClick={playNext}
          title="下一首"
        >
          &#xe600;
        </span>
        <span 
          className="iconfont queue-btn"
          onClick={() => setShowQueue(true)}
          title="播放队列"
        >
          &#xe605;
        </span>
      </section>
    </footer>
  )
}

export default PlayerBar
