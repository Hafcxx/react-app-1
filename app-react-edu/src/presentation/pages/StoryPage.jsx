import { useState } from 'react'
import { useGame } from '../hooks/useGame.js'
import { useNavigation } from '../hooks/useNavigation.js'
import { Button, ProgressBar } from '../components/UI.jsx'
import { Link } from '../components/Link.jsx'
import { CharacterPortrait } from '../components/CharacterPortrait.jsx'

export function StoryPage({ chapterId, levelId }) {
  const { game, character } = useGame()
  const { navigate } = useNavigation()
  const chapter = game.getChapterById(chapterId)
  const level = chapter?.levels.find((item) => item.id === levelId)
  const scenes = game.getScenesForLevel(levelId)
  const [sceneIndex, setSceneIndex] = useState(0)
  const scene = scenes[sceneIndex]

  if (!chapter || !level) return <div className="story-not-found"><h1>Esta historia aún no está en el mapa</h1><Link to="/world-map" className="button button--primary">Volver al mapa</Link></div>
  if (!scene) return <div className="story-not-found"><h1>La historia de este nivel aún no está disponible</h1><Link to="/world-map" className="button button--primary">Volver al mapa</Link></div>

  return (
    <div className="story-page">
      <header className="story-topbar"><Link to="/world-map" className="story-back">← <span>Volver al mapa</span></Link><div><span className="eyebrow">{chapter.name}</span><strong>{level.name}</strong></div><button className="story-skip" onClick={() => navigate(`/battle/${levelId}`)}>Saltar introducción ↗</button></header>
      <div className="story-progress"><span>HISTORIA</span><ProgressBar value={Math.round(((sceneIndex + 1) / scenes.length) * 100)} /><small>{sceneIndex + 1} / {scenes.length}</small></div>
      <div className="story-scene">
        <div className="story-landscape">
          <div className="story-stars">✦  ·    ✧  ·  ✦</div><div className="story-moon">☾</div>
          <div className="story-mountains">⛰️  🌲  🌳  🌲  ⛰️</div>
          <div className="story-illustration">{scene.illustration}</div>
          <CharacterPortrait id={scene.portrait} className="story-companion" alt="" />
          <div className="story-land-ground">🌿 🌱 🌾 🌿 🌱 🌾</div>
        </div>
        <section className="dialogue-box"><div className="dialogue-speaker"><CharacterPortrait id={scene.portrait} className="dialogue-speaker-portrait" alt="" /><strong>{scene.speaker}</strong><i>✦</i></div><p>{scene.text}</p><div className="dialogue-math"><span>✧</span><div><small>APRENDE EN LA AVENTURA</small><strong>{level.topic}</strong><p>{level.objective}</p></div></div>
          <div className="dialogue-actions">{sceneIndex > 0 ? <Button variant="text" onClick={() => setSceneIndex((current) => current - 1)}>← Diálogo anterior</Button> : <span />}{sceneIndex < scenes.length - 1 ? <Button onClick={() => setSceneIndex((current) => current + 1)}>Continuar diálogo <span>→</span></Button> : <Button onClick={() => navigate(`/battle/${levelId}`)}>Comenzar desafío <span>⚔</span></Button>}</div>
        </section>
      </div>
      <div className="story-player-chip"><CharacterPortrait id={character.appearance} className="story-player-portrait" alt="" /><div><strong>{character.name}</strong><small>Nivel {character.level} · {character.className}</small></div></div>
    </div>
  )
}
