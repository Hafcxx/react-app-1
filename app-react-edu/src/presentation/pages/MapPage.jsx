import { useState } from 'react'
import { LEVEL_STATES } from '../../domain/enums/gameEnums.js'
import { useGame } from '../hooks/useGame.js'
import { Button, ProgressBar } from '../components/UI.jsx'
import { Link } from '../components/Link.jsx'
import { CharacterPortrait } from '../components/CharacterPortrait.jsx'

const chapterIcons = ['🏰', '🌲', '🏙️', '🗼', '🔭', '🐉']

export function MapPage() {
  const { game, character, completedLevels } = useGame()
  const chapters = game.getChapters()
  const [selectedId, setSelectedId] = useState(chapters[1]?.id ?? chapters[0]?.id)
  const selectedChapter = chapters.find((chapter) => chapter.id === selectedId) ?? chapters[0]

  if (!selectedChapter) return null

  const selectedIndex = chapters.indexOf(selectedChapter)
  const getState = (level) => completedLevels.includes(level.id) ? LEVEL_STATES.COMPLETED : level.state
  const chapterRewards = selectedChapter.levels.reduce((rewards, level) => ({
    experience: rewards.experience + level.reward.experience,
    tokens: rewards.tokens + level.reward.tokens,
  }), { experience: 0, tokens: 0 })
  const starsEarned = Math.min(3, Math.round(selectedChapter.progress / 34))
  const overallProgress = Math.round(chapters.reduce((sum, chapter) => sum + chapter.progress, 0) / chapters.length)
  const experienceInLevel = character.experience % 100

  return (
    <div className="map-page">
      <div className="map-world" aria-label="Mapa ilustrado con las regiones del reino">
        <svg className="map-route-art" viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 225 270 C 350 245, 400 300, 510 235 S 700 180, 770 170 S 750 390, 700 450 S 420 500, 300 455" />
        </svg>
        {chapters.map((chapter, index) => {
          const locked = chapter.progress === 0
          const stars = Math.min(3, Math.round(chapter.progress / 34))
          return (
            <button
              key={chapter.id}
              className={`map-node map-node--${index + 1} ${selectedChapter.id === chapter.id ? 'is-selected' : ''} ${locked ? 'is-locked' : ''}`}
              onClick={() => setSelectedId(chapter.id)}
              aria-pressed={selectedChapter.id === chapter.id}
              aria-label={`${chapter.name}, ${chapter.progress}% de progreso${locked ? ', bloqueado' : ''}`}
            >
              {locked && <span className="map-node-lock" aria-hidden="true">🔒</span>}
              <span className="map-node-plaque"><strong>{chapter.name}</strong></span>
              <span className="map-node-stars" aria-label={`${stars} de 3 estrellas`}>
                {[0, 1, 2].map((star) => <span key={star} className={star < stars ? 'is-earned' : ''}>★</span>)}
              </span>
              <span className="map-node-beacon" aria-hidden="true">{chapterIcons[index]}</span>
            </button>
          )
        })}
      </div>

      <header className="map-hud">
        <div className="map-player-hud">
          <div className="map-player-portrait"><CharacterPortrait id={character.appearance} alt="" /></div>
          <div className="map-player-info">
            <strong>{character.name}</strong>
            <div><b>Nivel {character.level}</b><span>{experienceInLevel} / 100 EXP</span></div>
            <ProgressBar value={experienceInLevel} />
          </div>
        </div>
        <h1 className="map-title-badge"><span aria-hidden="true">✥</span> Mapa de Aventuras</h1>
        <div className="map-resources">
          <span aria-hidden="true">🪙</span><strong>{character.tokens}</strong><small>Tokens</small>
          <Link to="/shop" aria-label="Ir a la tienda">＋</Link>
        </div>
      </header>

      <aside className="map-detail-panel" aria-live="polite">
        <div className={`map-detail-art map-detail-art--${selectedIndex + 1}`} aria-hidden="true">
          <span>{chapterIcons[selectedIndex]}</span>
        </div>
        <h2>{selectedChapter.name}</h2>
        <p className="map-detail-description">{selectedChapter.description}</p>
        <div className="map-detail-progress">
          <div><strong>Progreso</strong><span>★ {starsEarned} / 3</span></div>
          <ProgressBar value={selectedChapter.progress} />
        </div>
        <div className="map-detail-rewards">
          <h3>Recompensas</h3>
          <div>
            <span><b>🪙</b><strong>+{chapterRewards.tokens}</strong><small>Tokens</small></span>
            <span><b>✦</b><strong>+{chapterRewards.experience}</strong><small>EXP</small></span>
            <span><b>📚</b><strong>{selectedChapter.levels.length}</strong><small>Desafíos</small></span>
          </div>
        </div>
        <div className="map-level-list">
          <h3>Niveles de la región</h3>
          {selectedChapter.levels.map((level, index) => {
            const state = getState(level)
            const locked = state === LEVEL_STATES.LOCKED
            return (
              <div className="map-level-row" key={level.id}>
                <span className="map-level-number">{String(index + 1).padStart(2, '0')}</span>
                <div><strong>{level.name}</strong><small>{level.topic}</small></div>
                {locked
                  ? <Button variant="secondary" disabled aria-label={`${level.name}: bloqueado`}>🔒</Button>
                  : <Link to={`/story/${selectedChapter.id}/${level.id}`} aria-label={`Jugar ${level.name}`}>{state === LEVEL_STATES.COMPLETED ? '✓' : '›'}</Link>}
              </div>
            )
          })}
        </div>
      </aside>

      <section className="map-global-progress">
        <span className="map-global-medal" aria-hidden="true">✦</span>
        <div><strong>Tu progreso global</strong><div><b>{overallProgress}%</b><ProgressBar value={overallProgress} /></div></div>
      </section>
    </div>
  )
}
