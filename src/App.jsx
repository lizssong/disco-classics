import { useState } from 'react'
import './App.css'
import SongCard from './components/SongCard'
import { hotStuffLyrics } from './data/hotStuffLyrics'
import { sexyMusicLyrics } from './data/sexyMusicLyrics'

function App() {
  const [selectedSong, setSelectedSong] = useState('hotStuff')

  return (
    <div className="app">
      <header className="header">
        <h1>🎵 Disco Classics 🎵</h1>
        <p className="site-name">Ssongliz_box</p>
        <p>1970-80년대 디스코 시대의 불후의 명곡들</p>
      </header>

      <nav className="song-selector">
        <button 
          className={`song-btn ${selectedSong === 'hotStuff' ? 'active' : ''}`}
          onClick={() => setSelectedSong('hotStuff')}
        >
          Hot Stuff - Donna Summer
        </button>
        <button 
          className={`song-btn ${selectedSong === 'sexyMusic' ? 'active' : ''}`}
          onClick={() => setSelectedSong('sexyMusic')}
        >
          Sexy Music - The Nolans
        </button>
      </nav>

      <main className="main-content">
        {selectedSong === 'hotStuff' && <SongCard song={hotStuffLyrics} />}
        {selectedSong === 'sexyMusic' && <SongCard song={sexyMusicLyrics} />}
      </main>

      <footer className="footer">
        <p>© 2026 Ssongliz_box - Disco Classics | 엄마를 위한 노래 연습 웹사이트</p>
      </footer>
    </div>
  )
}

export default App
