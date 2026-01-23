import { useState } from 'react'
import './App.css'
import SongCard from './components/SongCard'
import { wantedLyrics } from './data/wantedLyrics'
import { sexyMusicLyrics } from './data/sexyMusicLyrics'
import { hotStuffLyrics } from './data/hotStuffLyrics'

function App() {
  const [selectedSong, setSelectedSong] = useState('wanted')

  const songs = [
    { id: 'wanted', title: 'Wanted - Bonnie Tyler', data: wantedLyrics },
    { id: 'sexyMusic', title: 'Sexy Music - The Nolans', data: sexyMusicLyrics },
    { id: 'hotStuff', title: 'Hot Stuff - Donna Summer', data: hotStuffLyrics }
  ]

  return (
    <div className="app">
      <header className="header">
        <h1>🎵 Disco Classics 🎵</h1>
        <p className="site-name">Ssongliz_box</p>
        <p>1970-80년대 디스코 시대의 불후의 명곡들</p>
      </header>

      <nav className="song-selector">
        {songs.map((song) => (
          <button 
            key={song.id}
            className={`song-btn ${selectedSong === song.id ? 'active' : ''}`}
            onClick={() => setSelectedSong(song.id)}
          >
            {song.title}
          </button>
        ))}
      </nav>

      <main className="main-content">
        {songs.map((song) => (
          selectedSong === song.id && <SongCard key={song.id} song={song.data} />
        ))}
      </main>

      <footer className="footer">
        <p>© 2026 Ssongliz_box - Disco Classics | 엄마를 위한 노래 연습 웹사이트</p>
      </footer>
    </div>
  )
}

export default App
