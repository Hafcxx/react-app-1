import { useState } from 'react'
import { useGame } from '../hooks/useGame.js'
import { useNavigation } from '../hooks/useNavigation.js'
import { Button, PageHeading, Panel } from '../components/UI.jsx'
import { CharacterPortrait } from '../components/CharacterPortrait.jsx'

const appearances = [
  { id: 'luna', name: 'Maga Luna' },
  { id: 'espadachin', name: 'Espadachín' },
  { id: '🧝🏽‍♀️', name: 'Exploradora élfica' },
  { id: '🧑🏻‍🚀', name: 'Exploradora' },
]

export function CharacterPage() {
  const { character, saveCharacter, game, signIn } = useGame()
  const { navigate } = useNavigation()
  const [name, setName] = useState(character.name)
  const [className, setClassName] = useState(character.className)
  const [appearance, setAppearance] = useState(character.appearance)
  const classes = game.getCharacterClasses()

  const confirmCharacter = (event) => {
    event.preventDefault()
    saveCharacter({ name: name.trim() || 'Aventurero', className, appearance })
    signIn()
    navigate('/home')
  }

  return (
    <div className="page-wrap character-create">
      <PageHeading eyebrow="EL COMIENZO DE TU LEYENDA" title="Crea tu personaje" description="Elige quién quieres ser en esta aventura." />
      <div className="character-setup">
        <form onSubmit={confirmCharacter}>
          <Panel className="setup-panel">
            <label htmlFor="character-name">Nombre del personaje</label>
            <input id="character-name" maxLength="20" value={name} onChange={(event) => setName(event.target.value)} placeholder="Escribe un nombre" />
            <div className="field-heading"><label>Elige tu clase</label><span>Selecciona tu camino</span></div>
            <div className="class-grid">
              {classes.map((characterClass) => (
                <button type="button" key={characterClass.name} className={`class-choice ${className === characterClass.name ? 'is-selected' : ''}`} onClick={() => setClassName(characterClass.name)}>
                  <span>{characterClass.icon}</span><strong>{characterClass.name}</strong><small>{characterClass.description}</small>
                </button>
              ))}
            </div>
            <div className="field-heading"><label>Elige tu apariencia</label><span>Siempre puedes cambiarla</span></div>
            <div className="appearance-options">
              {appearances.map((option) => <button type="button" key={option.id} aria-label={`Apariencia: ${option.name}`} className={appearance === option.id ? 'is-selected' : ''} onClick={() => setAppearance(option.id)}><CharacterPortrait id={option.id} alt="" /></button>)}
            </div>
            <Button type="submit" className="button--wide">Confirmar personaje <span>→</span></Button>
          </Panel>
        </form>
        <Panel className="character-preview">
          <span className="eyebrow">TU AVENTURERO</span><div className="preview-scene"><div className="preview-glow" /><CharacterPortrait id={appearance} className="preview-character" alt="" /><span className="preview-ground">🌿 🌱 🌿</span></div>
          <h2>{name || 'Tu nombre'}</h2><span className="class-pill">{classes.find((item) => item.name === className)?.icon} {className}</span>
          <p>Tu viaje por el Reino del Saber comienza ahora.</p>
        </Panel>
      </div>
    </div>
  )
}
