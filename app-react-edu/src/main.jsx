import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './main/App.jsx'
import { createGameUseCases } from './application/use-cases/gameUseCases.js'
import { createMockRepositories } from './infrastructure/mock/repositories/mockRepositories.js'
import './presentation/styles/game.css'

const game = createGameUseCases(createMockRepositories())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App game={game} />
  </StrictMode>,
)
