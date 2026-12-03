/**
 * Application boundary consumed by the presentation layer.
 *
 * @typedef {Object} GameQueries
 * @property {() => import('../../domain/entities/models.js').User} getDemoUser
 * @property {() => import('../../domain/entities/models.js').PlayerCharacter} getDemoCharacter
 * @property {() => import('../../domain/entities/models.js').CharacterClass[]} getCharacterClasses
 * @property {() => import('../../domain/entities/models.js').Chapter[]} getChapters
 * @property {(chapterId: string) => import('../../domain/entities/models.js').Chapter|null} getChapterById
 * @property {(levelId: string) => import('../../domain/entities/models.js').StoryScene[]} getScenesForLevel
 * @property {(levelId: string) => import('../../domain/entities/models.js').MathQuestion[]} getQuestionsForLevel
 * @property {() => import('../../domain/entities/models.js').PracticeCategory[]} getPracticeCategories
 * @property {(levelId: string) => import('../../domain/entities/models.js').Enemy} getEnemyForLevel
 * @property {() => import('../../domain/entities/models.js').Reward} getBattleRewards
 * @property {(className: string) => import('../../domain/entities/models.js').ClassAbility[]} getAbilitiesForClass
 * @property {() => import('../../domain/entities/models.js').ClassAbility[]} getAllAbilities
 * @property {(character: import('../../domain/entities/models.js').PlayerCharacter) => import('../../domain/entities/models.js').PlayerStatistics} getPlayerStatistics
 */

export {}
