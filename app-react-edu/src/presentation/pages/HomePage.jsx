import { useGame } from '../hooks/useGame.js'
import { Panel, ProgressBar } from '../components/UI.jsx'
import { Link } from '../components/Link.jsx'
import { CharacterPortrait } from '../components/CharacterPortrait.jsx'

const recentAchievements = [
  { icon: '⚔️', title: 'Primera Victoria', reward: '+50 EXP' },
  { icon: '🌟', title: 'Explorador del Bosque', reward: '+100 EXP' },
  { icon: '🏅', title: 'Maestro de Matemáticas', reward: '+50 Tokens' },
]

export function HomePage() {
  const { character, game } = useGame()
  const chapters = game.getChapters()
  const chapter = chapters.find((item) => item.id === character.currentChapterId) ?? chapters[0]
  const currentLevel = chapter.levels.find((item) => item.id === character.currentLevelId) ?? chapter.levels[0]
  const statistics = game.getPlayerStatistics(character)
  const experienceInLevel = character.experience % 100
  const completedChaptersLabel = statistics.chaptersCompleted === 1
    ? '1 capítulo completado'
    : `${statistics.chaptersCompleted} capítulos completados`
  const shortcuts = [
    { to: '/world-map', icon: '🗺️', title: 'Mapa Mundial', caption: 'Explora nuevas regiones' },
    { to: `/story/${chapter.id}/${currentLevel.id}`, icon: '📖', title: 'Historia y Aprendizaje', caption: 'Descubre la historia' },
    { to: '/arena', icon: '⚔️', title: 'Arena de Batalla', caption: 'Resuelve ejercicios' },
    { to: '/shop', icon: '🏪', title: 'Tienda', caption: 'Gasta tus tokens' },
    { to: '/profile', icon: '🛡️', title: 'Mi Perfil', caption: 'Revisa tu progreso' },
  ]

  return (
    <div className="home-dashboard">
      <header className="home-hud">
        <div className="home-player">
          <div className="home-player-portrait">
            <CharacterPortrait id={character.appearance} alt="" />
          </div>
          <div className="home-player-info">
            <div className="home-game-title"><span>✦</span><strong>Reino del Saber</strong></div>
            <div className="home-level-label">
              <strong>Nivel {character.level}</strong>
              <span>{experienceInLevel} / 100 EXP</span>
            </div>
            <ProgressBar value={experienceInLevel} label={`Experiencia ${experienceInLevel}/100`} />
          </div>
        </div>
        <div className="home-resources" aria-label="Recursos disponibles">
          <div className="home-resource"><span aria-hidden="true">🪙</span><strong>{character.tokens}</strong><small>Tokens</small></div>
          <Link to="/shop" className="home-resource-action" aria-label="Ir a la tienda">＋</Link>
        </div>
      </header>

      <CharacterPortrait id={character.appearance} className="home-character-art" alt="" />

      <main className="home-info-column">
        <Panel className="home-mission-panel">
          <div className="home-panel-heading"><span className="home-mission-seal" aria-hidden="true">✦</span><h1>Misión Actual</h1></div>
          <div className="home-mission-content">
            <div className="home-mission-art" aria-hidden="true">💎</div>
            <div className="home-mission-copy">
              <strong>{currentLevel.name}</strong>
              <p>{currentLevel.objective}</p>
              <Link to="/world-map" className="home-map-button">Ir al Mapa <span aria-hidden="true">›</span></Link>
            </div>
          </div>
        </Panel>

        <Panel className="home-achievements-panel">
          <div className="home-panel-heading"><span className="home-trophy" aria-hidden="true">🏆</span><h2>Tus Logros Recientes</h2></div>
          <ul className="home-achievements-list">
            {recentAchievements.map((achievement) => (
              <li key={achievement.title}>
                <span className="home-achievement-icon" aria-hidden="true">{achievement.icon}</span>
                <strong>{achievement.title}</strong>
                <small>{achievement.reward}</small>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="home-statistics-panel">
          <div className="home-panel-heading"><span className="home-statistics-icon" aria-hidden="true">▮</span><h2>Tus Estadísticas</h2></div>
          <div className="home-stat-row"><span>💎 Tokens</span><strong>{statistics.tokens}</strong></div>
          <div className="home-stat-level">
            <div><span>Progreso de Nivel</span><strong>{experienceInLevel} / 100 EXP</strong></div>
            <ProgressBar value={experienceInLevel} />
          </div>
          <div className="home-stat-summary">
            <span>{completedChaptersLabel}</span>
            <span>{statistics.battlesWon} victorias</span>
          </div>
        </Panel>
      </main>

      <nav className="home-shortcut-grid" aria-label="Secciones principales">
        {shortcuts.map((shortcut) => (
          <Link key={shortcut.to} to={shortcut.to} className="shortcut-card">
            <span className="shortcut-icon" aria-hidden="true">{shortcut.icon}</span>
            <strong>{shortcut.title}</strong>
            <small>{shortcut.caption}</small>
          </Link>
        ))}
      </nav>
    </div>
  )
}
