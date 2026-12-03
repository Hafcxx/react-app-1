import { useGame } from '../hooks/useGame.js'
import { Link } from '../components/Link.jsx'
import { ProgressBar } from '../components/UI.jsx'
import { CharacterPortrait } from '../components/CharacterPortrait.jsx'

const navigation = [
  { to: '/home', icon: '⌂', label: 'Refugio' },
  { to: '/world-map', icon: '✥', label: 'Mapa' },
  { to: '/arena', icon: '⚔', label: 'Arena' },
  { to: '/shop', icon: '✧', label: 'Tienda' },
  { to: '/profile', icon: '◉', label: 'Personaje' },
]

export function GameLayout({ children }) {
  const { character, signOut } = useGame()
  const pathname = window.location.pathname
  const isHome = pathname === '/home'
  const isMap = pathname === '/world-map'
  const isAdventure = pathname === '/arena'
    || pathname === '/shop'
    || pathname === '/profile'
    || pathname.startsWith('/story/')
    || pathname.startsWith('/battle/')
  const shellClass = [
    'game-shell',
    isHome && 'game-shell--home',
    isMap && 'game-shell--map',
    isAdventure && 'game-shell--adventure',
  ].filter(Boolean).join(' ')

  return (
    <div className={shellClass}>
      <aside className="sidebar">
        <Link to="/home" className="brand">
          <span className="brand-mark">✦</span>
          <span><strong>Reino</strong><small>del Saber</small></span>
        </Link>
        <div className="sidebar-section-label">AVENTURA</div>
        <nav className="main-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className={window.location.pathname === item.to ? 'nav-item is-active' : 'nav-item'}>
              <span className="nav-icon">{item.icon}</span>{item.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip"><span>✦</span><p>¡Cada desafío te acerca a dominar las matemáticas!</p></div>
          <Link to="/login" className="logout-link" onClick={signOut}>↗ <span>Salir de la aventura</span></Link>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumbs"><span>Tu aventura</span><b>/</b><strong>Explorar</strong></div>
          <div className="topbar-profile">
            <div className="token-chip"><span>✧</span>{character.tokens} <small>tokens</small></div>
            <Link to="/profile" className="top-avatar" aria-label="Ver perfil"><CharacterPortrait id={character.appearance} alt="" /></Link>
          </div>
        </header>
        <main className="page-content">{children}</main>
        <footer className="site-footer"><span>✦</span> Un paso a la vez, una aventura a la vez.</footer>
      </div>
    </div>
  )
}

export function CharacterCard({ compact = false }) {
  const { character } = useGame()
  const progress = character.experience % 100

  return (
    <div className={`character-card ${compact ? 'character-card--compact' : ''}`}>
      <div className="character-portrait"><CharacterPortrait id={character.appearance} alt="" /><span className="portrait-sparkle">✦</span></div>
      <div className="character-info">
        <span className="eyebrow">NIVEL {character.level} · {character.className}</span>
        <h3>{character.name}</h3>
        {!compact && <ProgressBar value={progress} label={`Experiencia ${progress}/100`} />}
      </div>
    </div>
  )
}
