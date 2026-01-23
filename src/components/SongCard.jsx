import { useState } from 'react'
import '../styles/SongCard.css'

function extractYouTubeId(url) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)
  return match ? match[1] : null
}

function SongCard({ song }) {
  const [showEnglish, setShowEnglish] = useState(true)
  const [showPronunciation, setShowPronunciation] = useState(true)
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
          <h3>🎬 뮤직비디오</h3>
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
          📝 영어 가사
        </label>
        <label>
          <input 
            type="checkbox" 
            checked={showPronunciation} 
            onChange={(e) => setShowPronunciation(e.target.checked)}
          />
          🔊 발음 가이드
        </label>
        <label>
          <input 
            type="checkbox" 
            checked={showKorean} 
            onChange={(e) => setShowKorean(e.target.checked)}
          />
          🇰🇷 한국어 번역
        </label>
      </div>

      <div className="lyrics-container">
        {song.lyrics && song.lyrics.map((section, index) => (
          <div key={index} className="lyrics-section">
            <h4 className="section-title">{section.section}</h4>
            
            <div className="lyrics-lines">
              {section.lines.map((line, lineIndex) => (
                <div key={lineIndex} className="lyrics-line">
                  {showEnglish && (
                    <div className="lyrics-english">
                      <p>{line.english}</p>
                    </div>
                  )}
                  
                  {showPronunciation && (
                    <div className="lyrics-pronunciation">
                      <p>{line.pronunciation}</p>
                    </div>
                  )}
                  
                  {showKorean && (
                    <div className="lyrics-korean">
                      <p>{line.korean}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="song-links">
        <h3>📚 전체 가사 보기</h3>
        <a href="https://genius.com" target="_blank" rel="noopener noreferrer" className="link-btn">
          Genius Lyrics (영어)
        </a>
        <a href="https://www.musixmatch.com" target="_blank" rel="noopener noreferrer" className="link-btn">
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
