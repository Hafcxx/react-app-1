import {
  battleRewards,
  chapters,
  characterClasses,
  classAbilities,
  demoCharacter,
  demoUser,
  enemies,
  practiceCategories,
  questions,
  storyScenes,
} from '../data/gameData.js'
import {
  BattleRepository,
  CharacterRepository,
  ProgressRepository,
  QuestionRepository,
  ShopRepository,
  StoryRepository,
  UserRepository,
  WorldRepository,
} from '../../../domain/repositories/contracts.js'

export class MockUserRepository extends UserRepository {
  getDemoUser() {
    return { ...demoUser }
  }
}

export class MockCharacterRepository extends CharacterRepository {
  getDemoCharacter() {
    return { ...demoCharacter, unlockedAbilities: [...demoCharacter.unlockedAbilities] }
  }

  getCharacterClasses() {
    return characterClasses
  }
}

export class MockWorldRepository extends WorldRepository {
  getChapters() {
    return chapters
  }

  getChapterById(chapterId) {
    return chapters.find((chapter) => chapter.id === chapterId) ?? null
  }
}

export class MockStoryRepository extends StoryRepository {
  getScenesForLevel(levelId) {
    return storyScenes[levelId] ?? []
  }
}

export class MockQuestionRepository extends QuestionRepository {
  getQuestionsForLevel(levelId) {
    return questions.filter((question) => question.levelId === levelId)
  }

  getPracticeCategories() {
    return practiceCategories
  }
}

export class MockBattleRepository extends BattleRepository {
  getEnemyForLevel(levelId) {
    if (levelId.startsWith('practica-')) return enemies.find((enemy) => enemy.levelId === 'practica')
    return enemies.find((enemy) => enemy.levelId === levelId) ?? enemies[0]
  }

  getRewards() {
    return battleRewards
  }
}

export class MockShopRepository extends ShopRepository {
  getAbilitiesForClass(className) {
    return classAbilities.filter((ability) => ability.className === className)
  }

  getAllAbilities() {
    return classAbilities
  }
}

export class MockProgressRepository extends ProgressRepository {
  getPlayerStatistics(character = demoCharacter) {
    return {
      chaptersCompleted: chapters.filter((chapter) => chapter.progress === 100).length,
      battlesWon: 3,
      learningProgress: [
        { name: 'Números y operaciones', value: 72 },
        { name: 'Patrones y álgebra', value: 48 },
        { name: 'Geometría', value: 35 },
        { name: 'Medición', value: 55 },
        { name: 'Datos y probabilidades', value: 28 },
      ],
      overallProgress: Math.round(chapters.reduce((sum, chapter) => sum + chapter.progress, 0) / chapters.length),
      experience: character.experience,
      level: character.level,
      tokens: character.tokens,
    }
  }
}

export const createMockRepositories = () => ({
  users: new MockUserRepository(),
  characters: new MockCharacterRepository(),
  world: new MockWorldRepository(),
  story: new MockStoryRepository(),
  questions: new MockQuestionRepository(),
  battles: new MockBattleRepository(),
  shop: new MockShopRepository(),
  progress: new MockProgressRepository(),
})
