import { useState } from 'react'
import '../styles/SongCard.css'

function extractYouTubeId(url) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)
  return match ? match[1] : null
}

function SongCard({ song }) {
  const [showEnglish, setShowEnglish] = useState(true)
  const [showKorean, setShowKorean] = useState(true)

  const youtubeId = extractYouTubeId(song.youtubeLink)

  return (
    <div className="song-card">
      <div className="song-header">
        <h2>{song.title}</h2>
        <p className="artist">{song.artist}</p>
        <p className="album">{song.album} ({song.year})</p>
      </div>

      {youtubeId && (
        <div className="video-container">
          <h3>뮤직비디오</h3>
          <iframe
            width="100%"
            height="400"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={song.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}

      <div className="song-info">
        <p className="meaning">{song.meaning}</p>
      </div>

      <div className="lyrics-controls">
        <label>
          <input 
            type="checkbox" 
            checked={showEnglish} 
            onChange={(e) => setShowEnglish(e.target.checked)}
          />
          영어 가사 보기
        </label>
        <label>
          <input 
            type="checkbox" 
            checked={showKorean} 
            onChange={(e) => setShowKorean(e.target.checked)}
          />
          한국어 번역 보기
        </label>
      </div>

      <div className="lyrics-container">
        {song.sections.map((section, index) => (
          <div key={index} className={`lyrics-section ${section.type}`}>
            {section.number && <h4>[Verse {section.number}]</h4>}
            {section.label && <h4>[{section.label}]</h4>}
            {!section.number && !section.label && (
              <h4>[{section.type.charAt(0).toUpperCase() + section.type.slice(1)}]</h4>
            )}
            
            <div className="lyrics-content">
              {showEnglish && (
                <div className="lyrics-english">
                  {section.english.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
              
              {showKorean && (
                <div className="lyrics-korean">
                  {section.korean.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="song-links">
        <h3>전체 가사 보기</h3>
        <a href={song.geniusLink} target="_blank" rel="noopener noreferrer" className="link-btn">
          Genius Lyrics (영어)
        </a>
        <a href={song.musixmatchLink} target="_blank" rel="noopener noreferrer" className="link-btn">
          Musixmatch (다국어)
        </a>
        <a href={song.youtubeLink} target="_blank" rel="noopener noreferrer" className="link-btn">
          YouTube 뮤직비디오
        </a>
      </div>
    </div>
  )
}

export default SongCard
