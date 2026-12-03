/**
 * @returns {import('../interfaces/gameQueries.js').GameQueries & {
 * purchaseAbility: (character: object, abilityId: string) => {status: string, character?: object},
 * finishLevel: (character: object, levelId: string, reward: object, completedLevels: string[]) => {completed: boolean, character: object},
 * grantReward: (character: object, reward: object) => object,
 * resolveAnswer: (question: object, optionId: string) => {isCorrect: boolean, explanation: string},
 * resolveBattle: (playerHealth: number, correctAnswers: number, lastAnswerCorrect: boolean) => 'victory'|'defeat'
 * }}
 */
export const createGameUseCases = (repositories) => ({
  getDemoUser: () => repositories.users.getDemoUser(),
  getDemoCharacter: () => repositories.characters.getDemoCharacter(),
  getCharacterClasses: () => repositories.characters.getCharacterClasses(),
  getChapters: () => repositories.world.getChapters(),
  getChapterById: (chapterId) => repositories.world.getChapterById(chapterId),
  getScenesForLevel: (levelId) => repositories.story.getScenesForLevel(levelId),
  getQuestionsForLevel: (levelId) => repositories.questions.getQuestionsForLevel(levelId),
  getPracticeCategories: () => repositories.questions.getPracticeCategories(),
  getEnemyForLevel: (levelId) => repositories.battles.getEnemyForLevel(levelId),
  getBattleRewards: () => repositories.battles.getRewards(),
  getAbilitiesForClass: (className) => repositories.shop.getAbilitiesForClass(className),
  getAllAbilities: () => repositories.shop.getAllAbilities(),
  getPlayerStatistics: (character) => repositories.progress.getPlayerStatistics(character),
  purchaseAbility: (character, abilityId) => {
    const ability = repositories.shop.getAllAbilities().find((item) => item.id === abilityId)
    if (!ability) throw new Error(`Habilidad desconocida: ${abilityId}`)
    if (character.unlockedAbilities.includes(abilityId)) return { status: 'owned' }
    if (character.tokens < ability.price) return { status: 'insufficient-funds' }
    return {
      status: 'purchased',
      character: {
        ...character,
        tokens: character.tokens - ability.price,
        unlockedAbilities: [...character.unlockedAbilities, abilityId],
      },
    }
  },
  finishLevel: (character, levelId, reward, completedLevels) => {
    if (completedLevels.includes(levelId)) return { completed: false, character }
    return {
      completed: true,
      character: {
        ...character,
        experience: character.experience + reward.experience,
        tokens: character.tokens + reward.tokens,
      },
      grantReward: (character, reward) => ({
        ...character,
        experience: character.experience + reward.experience,
        tokens: character.tokens + reward.tokens,
      }),
    }
  },
  resolveAnswer: (question, optionId) => ({
    isCorrect: optionId === question.correctOptionId,
    explanation: question.explanation,
  }),
  resolveBattle: (playerHealth, correctAnswers, lastAnswerCorrect) => (
    playerHealth > 0 && (correctAnswers >= 2 || (lastAnswerCorrect && correctAnswers >= 1))
      ? 'victory'
      : 'defeat'
  ),
})
