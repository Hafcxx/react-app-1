import { useEffect } from 'react'
import { GameProvider } from '../presentation/hooks/GameContext.jsx'
import { useGame } from '../presentation/hooks/useGame.js'
import { useNavigation } from '../presentation/hooks/useNavigation.js'
import { GameLayout } from '../presentation/layouts/GameLayout.jsx'
import { resolveRoute } from '../routes/routeTable.js'
import { ArenaPage } from '../presentation/pages/ArenaPage.jsx'
import { BattlePage } from '../presentation/pages/BattlePage.jsx'
import { CharacterPage } from '../presentation/pages/CharacterPage.jsx'
import { HomePage } from '../presentation/pages/HomePage.jsx'
import { LoginPage } from '../presentation/pages/LoginPage.jsx'
import { MapPage } from '../presentation/pages/MapPage.jsx'
import { ProfilePage } from '../presentation/pages/ProfilePage.jsx'
import { ShopPage } from '../presentation/pages/ShopPage.jsx'
import { StoryPage } from '../presentation/pages/StoryPage.jsx'
import { Link } from '../presentation/components/Link.jsx'

function RoutedApp() {
  const { pathname, navigate } = useNavigation()
  const { user } = useGame()
  const route = resolveRoute(pathname)

  useEffect(() => {
    if (!user && route.screen !== 'login') navigate('/login', { replace: true })
  }, [navigate, route.screen, user])

  if (route.screen === 'login') return <LoginPage />
  if (route.screen === 'character') return <CharacterPage />
  if (route.screen === 'not-found') {
    return <GameLayout><div className="not-found"><span>🧭</span><h1>Este camino aún no existe</h1><p>Vuelve al mapa y sigue explorando.</p><Link to="/home" className="button button--primary">Volver al refugio</Link></div></GameLayout>
  }

  if (!user) return null

  let page
  switch (route.screen) {
    case 'home':
      page = <HomePage />
      break
    case 'map':
      page = <MapPage />
      break
    case 'story':
      page = <StoryPage key={`${route.params[0]}-${route.params[1]}`} chapterId={route.params[0]} levelId={route.params[1]} />
      break
    case 'battle':
      page = <BattlePage key={route.params[0]} levelId={route.params[0]} />
      break
    case 'arena':
      page = <ArenaPage />
      break
    case 'shop':
      page = <ShopPage />
      break
    case 'profile':
      page = <ProfilePage />
      break
    default:
      page = <HomePage />
  }

  return <GameLayout>{page}</GameLayout>
}

export default function App({ game }) {
  return <GameProvider game={game}><RoutedApp /></GameProvider>
}
