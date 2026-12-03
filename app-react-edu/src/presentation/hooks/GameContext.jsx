import { useMemo, useState } from 'react'
import { GameContext } from './gameContext.js'

export function GameProvider({ children, game }) {
  const [user, setUser] = useState(() => game.getDemoUser())
  const [character, setCharacter] = useState(() => game.getDemoCharacter())
  const [completedLevels, setCompletedLevels] = useState(['nivel-1-1', 'nivel-1-2'])

  const value = useMemo(() => ({
    game,
    user,
    character,
    completedLevels,
    signIn: () => setUser(game.getDemoUser()),
    signOut: () => setUser(null),
    saveCharacter: (nextCharacter) => setCharacter((current) => ({ ...current, ...nextCharacter })),
    completeLevel: (levelId, reward) => {
      const completion = game.finishLevel(character, levelId, reward, completedLevels)
      if (!completion.completed) return false
      setCompletedLevels((current) => [...current, levelId])
      setCharacter(completion.character)
      return true
    },
    grantPracticeReward: (reward) => setCharacter((current) => game.grantReward(current, reward)),
    purchaseAbility: (abilityId) => {
      const purchase = game.purchaseAbility(character, abilityId)
      if (purchase.status === 'purchased') setCharacter(purchase.character)
      return purchase.status
    },
  }), [character, completedLevels, game, user])

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
