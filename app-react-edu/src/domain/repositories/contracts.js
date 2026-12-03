const notImplemented = (name) => {
  throw new Error(`${name} debe implementar este método`)
}

export class UserRepository {
  getDemoUser() {
    return notImplemented('UserRepository.getDemoUser')
  }
}

export class CharacterRepository {
  getDemoCharacter() {
    return notImplemented('CharacterRepository.getDemoCharacter')
  }

  getCharacterClasses() {
    return notImplemented('CharacterRepository.getCharacterClasses')
  }
}

export class WorldRepository {
  getChapters() {
    return notImplemented('WorldRepository.getChapters')
  }

  getChapterById() {
    return notImplemented('WorldRepository.getChapterById')
  }
}

export class StoryRepository {
  getScenesForLevel() {
    return notImplemented('StoryRepository.getScenesForLevel')
  }
}

export class QuestionRepository {
  getQuestionsForLevel() {
    return notImplemented('QuestionRepository.getQuestionsForLevel')
  }

  getPracticeCategories() {
    return notImplemented('QuestionRepository.getPracticeCategories')
  }
}

export class BattleRepository {
  getEnemyForLevel() {
    return notImplemented('BattleRepository.getEnemyForLevel')
  }
}

export class ShopRepository {
  getAbilitiesForClass() {
    return notImplemented('ShopRepository.getAbilitiesForClass')
  }
}

export class ProgressRepository {
  getPlayerStatistics() {
    return notImplemented('ProgressRepository.getPlayerStatistics')
  }
}
