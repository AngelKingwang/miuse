import { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react'

const PlayerContext = createContext(null)

const defaultPlaylist = [
  { id: 1, title: '演员', artist: '薛之谦', duration: 300, src: '/audio/actor.mp3', cover: '/img/song_02.jpg' },
  { id: 2, title: '凉凉-(电视剧《三生三世十里桃花》片尾曲)', artist: '张碧晨&杨宗纬', duration: 333, src: '', cover: '/img/song_03.jpg' },
  { id: 3, title: '就这样大声呐喊吧-(电视剧《浪花一朵朵》片尾曲)', artist: '未知歌手', duration: 280, src: '', cover: '/img/song_04.jpg' },
  { id: 4, title: '可念不可说-(网剧《太子妃升职记》主题曲)', artist: '未知歌手', duration: 260, src: '', cover: '/img/song_05.jpg' },
  { id: 5, title: 'Lion Heart(现场版)', artist: '少女时代', duration: 320, src: '', cover: '/img/song_06.jpg' },
  { id: 6, title: '脸谱-(网剧《寒武纪》捡糖夫妇主题曲)', artist: '侯明昊', duration: 290, src: '', cover: '/img/song_08.jpg' },
]

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  const [playlist, setPlaylist] = useState(defaultPlaylist)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showQueue, setShowQueue] = useState(false)

  const currentSong = playlist[currentIndex] || null

  const formatTime = useCallback((time) => {
    if (!time || isNaN(time)) return '00:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }, [])

  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(err => {
        console.log('播放失败:', err)
      })
    }
  }, [])

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause()
    } else {
      play()
    }
  }, [isPlaying, play, pause])

  const playNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % playlist.length
    setCurrentIndex(nextIndex)
    setCurrentTime(0)
  }, [currentIndex, playlist.length])

  const playPrev = useCallback(() => {
    const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1
    setCurrentIndex(prevIndex)
    setCurrentTime(0)
  }, [currentIndex, playlist.length])

  const playSongAtIndex = useCallback((index) => {
    if (index >= 0 && index < playlist.length) {
      setCurrentIndex(index)
      setCurrentTime(0)
      setTimeout(() => play(), 100)
    }
  }, [playlist.length, play])

  const removeSong = useCallback((index) => {
    if (playlist.length <= 1) return
    const newPlaylist = playlist.filter((_, i) => i !== index)
    setPlaylist(newPlaylist)
    if (index === currentIndex) {
      setCurrentIndex(Math.min(currentIndex, newPlaylist.length - 1))
    } else if (index < currentIndex) {
      setCurrentIndex(currentIndex - 1)
    }
  }, [playlist, currentIndex])

  const reorderPlaylist = useCallback((fromIndex, toIndex) => {
    const newPlaylist = [...playlist]
    const [removed] = newPlaylist.splice(fromIndex, 1)
    newPlaylist.splice(toIndex, 0, removed)
    setPlaylist(newPlaylist)
    
    if (fromIndex === currentIndex) {
      setCurrentIndex(toIndex)
    } else if (fromIndex < currentIndex && toIndex >= currentIndex) {
      setCurrentIndex(currentIndex - 1)
    } else if (fromIndex > currentIndex && toIndex <= currentIndex) {
      setCurrentIndex(currentIndex + 1)
    }
  }, [playlist, currentIndex])

  const seekTo = useCallback((time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleDurationChange = () => setDuration(audio.duration || 0)
    const handleEnded = () => playNext()
    const handleLoadedData = () => {
      setDuration(audio.duration || 0)
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('durationchange', handleDurationChange)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('loadeddata', handleLoadedData)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('durationchange', handleDurationChange)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('loadeddata', handleLoadedData)
    }
  }, [playNext])

  useEffect(() => {
    if (audioRef.current && currentSong?.src) {
      audioRef.current.src = currentSong.src
      audioRef.current.load()
    }
  }, [currentSong?.src])

  const value = {
    audioRef,
    playlist,
    currentSong,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    showQueue,
    formatTime,
    play,
    pause,
    togglePlay,
    playNext,
    playPrev,
    playSongAtIndex,
    removeSong,
    reorderPlaylist,
    seekTo,
    setShowQueue,
  }

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="metadata" />
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const context = useContext(PlayerContext)
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider')
  }
  return context
}
