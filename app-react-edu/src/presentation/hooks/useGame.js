import { useContext } from 'react'
import { GameContext } from './gameContext.js'

export function useGame() {
  const game = useContext(GameContext)
  if (!game) throw new Error('useGame debe utilizarse dentro de GameProvider')
  return game
}
