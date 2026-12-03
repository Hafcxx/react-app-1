import { useGame } from '../hooks/useGame.js'
import { PageHeading, Panel, ProgressBar } from '../components/UI.jsx'
import { Link } from '../components/Link.jsx'
import { CharacterPortrait } from '../components/CharacterPortrait.jsx'

const classIcons = { Guerrero: '🛡️', Maga: '🔮', Sacerdote: '✨', Cazadora: '🏹' }

export function ProfilePage() {
  const { game, character } = useGame()
  const stats = game.getPlayerStatistics(character)
  const abilities = game.getAllAbilities().filter((ability) => character.unlockedAbilities.includes(ability.id))

  return (
    <div className="page-wrap">
      <PageHeading eyebrow="TU LIBRO DE AVENTURAS" title="Perfil del personaje" description="Todo lo que has descubierto en tu viaje." action={<Link to="/home" className="button button--secondary">← Volver al refugio</Link>} />
      <div className="profile-hero"><div className="profile-portrait"><CharacterPortrait id={character.appearance} alt="" /><span className="portrait-sparkle">✦</span></div><div className="profile-identity"><span className="eyebrow">AVENTURERO DEL REINO</span><h2>{character.name}</h2><span className="class-pill">{classIcons[character.className]} {character.className}</span><div className="profile-xp"><strong>Nivel {character.level}</strong><ProgressBar value={character.experience % 100} label={`Experiencia ${character.experience % 100}/100`} /></div></div><div className="profile-token"><span>✧</span><strong>{character.tokens}</strong><small>tokens</small></div></div>
      <div className="profile-stats-grid"><Panel><span className="stat-icon">🗺️</span><span className="eyebrow">AVENTURA</span><strong>{stats.chaptersCompleted}<small> / 6</small></strong><p>Capítulos completados</p></Panel><Panel><span className="stat-icon">⚔️</span><span className="eyebrow">VALENTÍA</span><strong>{stats.battlesWon}</strong><p>Batallas ganadas</p></Panel><Panel><span className="stat-icon">✧</span><span className="eyebrow">PROGRESO GENERAL</span><strong>{stats.overallProgress}<small>%</small></strong><ProgressBar value={stats.overallProgress} /></Panel></div>
      <div className="profile-columns"><Panel><div className="section-title"><div><span className="eyebrow">TUS CONOCIMIENTOS</span><h2>Progreso por eje</h2></div><span>📚</span></div><div className="learning-list">{stats.learningProgress.map((item) => <div className="learning-item" key={item.name}><div><strong>{item.name}</strong><span>{item.value}%</span></div><ProgressBar value={item.value} /></div>)}</div></Panel><Panel className="profile-abilities"><div className="section-title"><div><span className="eyebrow">PODERES DESBLOQUEADOS</span><h2>Tus habilidades</h2></div><span>✨</span></div>{abilities.length ? <div className="owned-abilities">{abilities.map((ability) => <div key={ability.id}><span>{ability.icon}</span><div><strong>{ability.name}</strong><small>{ability.effect}</small></div><i>✓</i></div>)}</div> : <div className="no-abilities"><span>🔒</span><p>Aún no has desbloqueado habilidades.</p><Link to="/shop" className="text-link">Visitar la tienda →</Link></div>}<Link to="/shop" className="profile-shop-link">Explorar habilidades <span>→</span></Link></Panel></div>
      <div className="profile-bottom-actions"><Link to="/world-map" className="button button--secondary">Ver mapa del mundo</Link><Link to="/home" className="text-link">Volver al refugio →</Link></div>
    </div>
  )
}
