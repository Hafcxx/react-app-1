import { useState } from 'react'
import { useGame } from '../hooks/useGame.js'
import { Button, EmptyState, ProgressBar } from '../components/UI.jsx'
import { Link } from '../components/Link.jsx'
import { CharacterPortrait } from '../components/CharacterPortrait.jsx'

export function BattlePage({ levelId }) {
  const { game, character, completeLevel, grantPracticeReward } = useGame()
  const isPractice = levelId.startsWith('practice-')
  const practiceId = isPractice ? levelId.slice('practice-'.length) : null
  const practiceContent = practiceId
    ? game.getPracticeCategories().flatMap((category) => category.topics).find((topic) => topic.id === practiceId)
    : null
  const contentLevelId = practiceContent?.levelId ?? levelId
  const questions = game.getQuestionsForLevel(contentLevelId)
  const enemy = game.getEnemyForLevel(contentLevelId)
  const reward = isPractice && practiceContent ? practiceContent.reward : game.getBattleRewards()
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [enemyHealth, setEnemyHealth] = useState(enemy.health)
  const [playerHealth, setPlayerHealth] = useState(100)
  const [phase, setPhase] = useState('playing')
  const [hiddenOptions, setHiddenOptions] = useState([])
  const [powerUsed, setPowerUsed] = useState(false)
  const [hintVisible, setHintVisible] = useState(false)

  if (!questions.length) return <div className="battle-page"><EmptyState icon="📜" title="No hay preguntas para este desafío">Vuelve al mapa y elige otro nivel.</EmptyState><Link to="/world-map" className="button button--primary">Ir al mapa</Link></div>

  const question = questions[questionIndex % questions.length]
  const hasHalfAbility = character.unlockedAbilities.includes('guerrero-mitad')
  const chooseAnswer = (option) => {
    if (answer || phase !== 'playing' || hiddenOptions.includes(option.id)) return
    const resolution = game.resolveAnswer(question, option.id)
    setAnswer({ ...option, ...resolution })
    if (resolution.isCorrect) {
      setCorrectCount((count) => count + 1)
      setEnemyHealth((health) => Math.max(0, health - Math.ceil(100 / questions.length)))
    } else {
      setPlayerHealth((health) => Math.max(0, health - 30))
    }
  }

  const usePower = () => {
    if (powerUsed || answer || phase !== 'playing' || !character.unlockedAbilities.length) return
    setPowerUsed(true)
    if (hasHalfAbility) {
      setHiddenOptions(question.options.filter((option) => option.id !== question.correctOptionId).slice(0, 2).map((option) => option.id))
    } else {
      setHintVisible(true)
    }
  }

  const continueBattle = () => {
    if (questionIndex === questions.length - 1) {
      const outcome = game.resolveBattle(playerHealth, correctCount, answer?.isCorrect)
      const won = outcome === 'victory'
      setPhase(outcome)
      if (won) {
        if (isPractice) grantPracticeReward(reward)
        else completeLevel(levelId, reward)
      }
      return
    }
    setQuestionIndex((index) => index + 1)
    setAnswer(null)
    setHiddenOptions([])
    setHintVisible(false)
  }

  const restartBattle = () => {
    setQuestionIndex(0)
    setAnswer(null)
    setCorrectCount(0)
    setEnemyHealth(enemy.health)
    setPlayerHealth(100)
    setPhase('playing')
    setHiddenOptions([])
    setPowerUsed(false)
    setHintVisible(false)
  }

  if (phase !== 'playing') {
    const victory = phase === 'victory'
    return (
      <div className="battle-result">
        <div className={`result-medallion ${victory ? '' : 'result-medallion--defeat'}`}>{victory ? '🏆' : '💪'}</div>
        <span className="eyebrow">{victory ? '¡DESAFÍO SUPERADO!' : 'CADA INTENTO TE HACE MÁS FUERTE'}</span>
        <h1>{victory ? '¡Victoria!' : '¡Sigue practicando!'}</h1>
        <p>{victory ? `Has vencido a ${enemy.name} usando tus conocimientos.` : 'Repasa la explicación y vuelve a intentarlo. ¡Tú puedes!'}</p>
        {victory && <div className="earned-rewards"><span>★ <strong>{reward.experience}</strong> XP</span><span>✧ <strong>{reward.tokens}</strong> tokens</span></div>}
        <div className="result-actions"><Button onClick={restartBattle}>{victory ? 'Jugar de nuevo' : 'Reintentar'} ↻</Button><Link to={isPractice ? '/arena' : '/world-map'} className="button button--secondary">{isPractice ? 'Volver a la arena' : 'Volver al mapa'}</Link><Link to="/home" className="text-link">Ir al refugio →</Link></div>
      </div>
    )
  }

  return (
    <div className="battle-page">
      <header className="battle-header"><Link to={isPractice ? '/arena' : '/world-map'} className="story-back">← <span>Salir del combate</span></Link><div><span className="eyebrow">{isPractice ? 'ARENA DE PRÁCTICA' : 'COMBATE MATEMÁTICO'}</span><strong>{practiceContent?.name ?? enemy.name}</strong></div><span className="question-count">PREGUNTA <strong>{questionIndex + 1}</strong> / {questions.length}</span></header>
      <div className="battle-scene">
        <div className="battle-sky">✦    ☁   ✧     ☁</div>
        <div className="battle-combatants">
          <div className="combatant combatant--player">
            <div className={`combatant-avatar ${answer ? answer.isCorrect ? 'is-attacking' : 'is-hit' : ''}`}><CharacterPortrait id={character.appearance} className="combatant-portrait" alt="" /></div>
            <div className="combatant-status">
              <div className="combatant-status-emblem"><CharacterPortrait id={character.appearance} className="combatant-status-portrait" alt="" /></div>
              <div className="combatant-status-info">
                <div className="combatant-status-heading"><strong>{character.name}</strong><small>{character.className} · Nv. {character.level}</small></div>
                <ProgressBar value={playerHealth} />
                <div className="combatant-status-health"><span>PV</span><strong>{playerHealth} / 100</strong></div>
              </div>
            </div>
          </div>
          <div className="turn-indicator"><span>✦</span><small>TU TURNO</small><i>⚔</i></div>
          <div className="combatant combatant--enemy">
            <div className={`combatant-avatar ${answer ? answer.isCorrect ? 'is-hit' : 'is-attacking' : ''}`}><CharacterPortrait id={enemy.portraitId ?? enemy.icon} className="combatant-portrait" alt="" /></div>
            <div className="combatant-status">
              <div className="combatant-status-emblem"><CharacterPortrait id={enemy.portraitId ?? enemy.icon} className="combatant-status-portrait" alt="" /></div>
              <div className="combatant-status-info">
                <div className="combatant-status-heading"><strong>{enemy.name}</strong><small>Guardián del desafío</small></div>
                <ProgressBar value={enemyHealth} />
                <div className="combatant-status-health"><span>PV</span><strong>{enemyHealth} / 100</strong></div>
              </div>
            </div>
          </div>
        </div><div className="battle-land">🌿 🌱 🌾 🌿 🌱 🌾</div>
      <section className="question-panel">
        <div className="question-heading"><span className="question-mark">?</span><div><span className="eyebrow">RESUELVE PARA ATACAR</span><h2>{question.prompt}</h2></div></div>
        <div className="answer-grid">{question.options.map((option, index) => {
          const isCorrectOption = answer && option.id === question.correctOptionId
          const isWrongOption = answer && answer.id === option.id && !answer.isCorrect
          return <button key={option.id} className={`answer-option ${isCorrectOption ? 'is-correct' : ''} ${isWrongOption ? 'is-wrong' : ''}`} onClick={() => chooseAnswer(option)} disabled={Boolean(answer) || hiddenOptions.includes(option.id)}><span>{String.fromCharCode(65 + index)}</span>{option.text}</button>
        })}</div>
        {hintVisible && <div className="answer-feedback is-correct"><strong>✦ Una pista para ti</strong><p>{question.explanation}</p></div>}
        {answer && <div className={`answer-feedback ${answer.isCorrect ? 'is-correct' : 'is-wrong'}`}><strong>{answer.isCorrect ? '¡Muy bien! ✨' : '¡Buen intento! Repasemos.'}</strong><p>{question.explanation}</p></div>}
        <div className="battle-actions"><button className="power-button" disabled={!character.unlockedAbilities.length || powerUsed || Boolean(answer)} onClick={usePower}><span>✦</span><span><strong>{hasHalfAbility ? 'Poder 50/50' : 'Poder especial'}</strong><small>{powerUsed ? 'Ya utilizado' : character.unlockedAbilities.length ? 'Disponible una vez' : 'Desbloquea habilidades en la tienda'}</small></span></button>{answer ? <Button onClick={continueBattle}>{questionIndex === questions.length - 1 ? 'Ver resultado' : 'Continuar'} <span>→</span></Button> : <span className="turn-hint">Elige una respuesta para atacar</span>}</div>
      </section>
      </div>
    </div>
  )
}
