/**
 * Domain model contracts. These JSDoc types keep the game data independent
 * from React and its presentation layer.
 *
 * @typedef {{ id: string, username: string, email: string }} User
 * @typedef {{ id: string, name: string, description: string, icon: string }} CharacterClass
 * @typedef {{ id: string, name: string, description: string, effect: string, price: number, icon: string, className: string }} ClassAbility
 * @typedef {{ id: string, name: string, className: string, appearance: string, level: number, experience: number, tokens: number, currentChapterId: string, currentLevelId: string, unlockedAbilities: string[] }} PlayerCharacter
 * @typedef {{ id: string, name: string, description: string, topics: string[], progress: number, levels: Level[] }} Chapter
 * @typedef {{ id: string, chapterId: string, name: string, objective: string, topic: string, state: string, reward: Reward }} Level
 * @typedef {{ id: string, name: string, description: string, topics: string[], progress: number, levels: Level[] }} Chapter
 * @typedef {{ id: string, name: string }} LearningObjective
 * @typedef {{ id: string, speaker: string, portrait: string, illustration: string, text: string }} StoryScene
 * @typedef {{ id: string, text: string, speaker: string, portrait: string, illustration: string }} Dialogue
 * @typedef {{ id: string, levelId: string, prompt: string, explanation: string, options: AnswerOption[], correctOptionId: string }} MathQuestion
 * @typedef {{ id: string, text: string }} AnswerOption
 * @typedef {{ id: string, name: string, icon: string, portraitId?: string, health: number }} Enemy
 * @typedef {{ id: string, levelId: string, playerHealth: number, enemyHealth: number, turn: number }} Battle
 * @typedef {{ id: string, experience: number, tokens: number }} Reward
 * @typedef {{ id: string, name: string, description: string, topics: PracticeContent[] }} PracticeCategory
 * @typedef {{ id: string, name: string, description: string, difficulty: string, questionCount: number, reward: Reward }} PracticeContent
 * @typedef {{ id: string, name: string, className: string, portrait: string, level: number, experience: number, tokens: number }} PlayerStatistics
 */

export const createPlayerCharacter = ({
  id = 'player',
  name = 'Aventurero',
  className = 'Guerrero',
  appearance = 'luna',
  level = 4,
  experience = 320,
  tokens = 245,
  currentChapterId = 'capitulo-1',
  currentLevelId = 'nivel-1-1',
  unlockedAbilities = [],
} = {}) => ({
  id,
  name,
  className,
  appearance,
  level,
  experience,
  tokens,
  currentChapterId,
  currentLevelId,
  unlockedAbilities,
})
