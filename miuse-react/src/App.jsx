import { useState } from 'react'
import { PlayerProvider } from './context/PlayerContext'
import Header from './components/Header'
import HomePage from './components/HomePage'
import PlayerBar from './components/PlayerBar'
import PlayerPage from './components/PlayerPage'
import PlayQueue from './components/PlayQueue'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <PlayerProvider>
      <div className="app">
        {currentPage === 'home' ? (
          <>
            <Header />
            <HomePage />
            <PlayerBar />
          </>
        ) : (
          <PlayerPage />
        )}
        <PlayQueue />
        
        <div className="page-switch">
          <button onClick={() => setCurrentPage(currentPage === 'home' ? 'player' : 'home')}>
            {currentPage === 'home' ? '播放页面' : '返回首页'}
          </button>
        </div>
      </div>
    </PlayerProvider>
  )
}

export default App
