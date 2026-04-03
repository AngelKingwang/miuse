import React, { useState, useRef, useEffect, useCallback } from 'react'
import './App.css'

function App() {
  const songs = [
    {
      id: 1,
      title: '演员',
      artist: '薛之谦',
      duration: 333,
      audioUrl: '/演员.mp3'
    },
    {
      id: 2,
      title: '凉凉',
      artist: '张碧晨&杨宗纬',
      duration: 333,
      audioUrl: ''
    },
    {
      id: 3,
      title: '就这样大声呐喊吧',
      artist: '未知歌手',
      duration: 280,
      audioUrl: ''
    },
    {
      id: 4,
      title: '可念不可说',
      artist: '未知歌手',
      duration: 310,
      audioUrl: ''
    },
    {
      id: 5,
      title: 'Lion Heart',
      artist: '少女时代',
      duration: 295,
      audioUrl: ''
    },
    {
      id: 6,
      title: '脸谱',
      artist: '侯明昊',
      duration: 267,
      audioUrl: ''
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showQueue, setShowQueue] = useState(false)
  const [playlist, setPlaylist] = useState(songs)
  const audioRef = useRef(null)

  const currentSong = playlist[currentIndex] || null

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds < 0) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handlePlayPause = useCallback(() => {
    if (!audioRef.current || !currentSong?.audioUrl) return
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }, [isPlaying, currentSong])

  const handlePrevSong = useCallback(() => {
    setCurrentIndex(prev => prev === 0 ? playlist.length - 1 : prev - 1)
    setIsPlaying(true)
  }, [playlist.length])

  const handleNextSong = useCallback(() => {
    setCurrentIndex(prev => prev === playlist.length - 1 ? 0 : prev + 1)
    setIsPlaying(true)
  }, [playlist.length])

  const handleSeek = useCallback((time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }, [])

  const handlePlaySong = useCallback((index) => {
    setCurrentIndex(index)
    setIsPlaying(true)
  }, [])

  const handleDeleteSong = useCallback((index) => {
    if (playlist.length <= 1) return
    const newPlaylist = playlist.filter((_, i) => i !== index)
    setPlaylist(newPlaylist)
    if (index === currentIndex) {
      setCurrentIndex(Math.min(currentIndex, newPlaylist.length - 1))
    } else if (index < currentIndex) {
      setCurrentIndex(prev => prev - 1)
    }
  }, [playlist, currentIndex])

  useEffect(() => {
    if (audioRef.current && currentSong?.audioUrl) {
      audioRef.current.src = currentSong.audioUrl
      if (isPlaying) {
        audioRef.current.play()
      }
    }
  }, [currentSong, isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      const updateTime = () => setCurrentTime(audio.currentTime)
      const updateDuration = () => setDuration(audio.duration)
      audio.addEventListener('timeupdate', updateTime)
      audio.addEventListener('loadedmetadata', updateDuration)
      return () => {
        audio.removeEventListener('timeupdate', updateTime)
        audio.removeEventListener('loadedmetadata', updateDuration)
      }
    }
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>音乐播放器</h1>
      </header>

      <main className="main-content">
        <div className="current-song">
          <h2>{currentSong?.title || '请选择歌曲'}</h2>
          <p>{currentSong?.artist || '未知歌手'}</p>
        </div>

        <div className="progress-bar">
          <span className="time">{formatTime(currentTime)}</span>
          <div className="progress-track">
            <div 
              className="progress-fill"
              style={{ width: duration > 0 ? `${(currentTime / duration) * 100}%` : '0%' }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const percentage = (e.clientX - rect.left) / rect.width
                handleSeek(percentage * duration)
              }}
            />
          </div>
          <span className="time">{formatTime(duration)}</span>
        </div>

        <div className="controls">
          <button className="control-btn" onClick={handlePrevSong} disabled={!currentSong?.audioUrl}>
            上一首
          </button>
          <button className="control-btn play-btn" onClick={handlePlayPause} disabled={!currentSong?.audioUrl}>
            {isPlaying ? '暂停' : '播放'}
          </button>
          <button className="control-btn" onClick={handleNextSong} disabled={!currentSong?.audioUrl}>
            下一首
          </button>
        </div>

        <button className="queue-btn" onClick={() => setShowQueue(!showQueue)}>
          {showQueue ? '隐藏队列' : '显示队列'}
        </button>

        {showQueue && (
          <div className="queue">
            <h3>播放队列</h3>
            <ul>
              {playlist.map((song, index) => (
                <li key={song.id} className={index === currentIndex ? 'active' : ''}>
                  <span onClick={() => handlePlaySong(index)}>{song.title} - {song.artist}</span>
                  <button onClick={() => handleDeleteSong(index)} className="delete-btn">删除</button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>

      <audio ref={audioRef} />
    </div>
  )
}

export default App
