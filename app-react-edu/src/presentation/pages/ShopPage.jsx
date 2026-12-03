import { useState } from 'react'
import { CHARACTER_CLASSES } from '../../domain/enums/gameEnums.js'
import { useGame } from '../hooks/useGame.js'
import { Button, PageHeading, Panel } from '../components/UI.jsx'
import { Link } from '../components/Link.jsx'

const classIcons = { Guerrero: '🛡️', Maga: '🔮', Sacerdote: '✨', Cazadora: '🏹' }

export function ShopPage() {
  const { game, character, purchaseAbility } = useGame()
  const [className, setClassName] = useState(character.className)
  const [message, setMessage] = useState('')
  const abilities = game.getAbilitiesForClass(className)

  const buyAbility = (ability) => {
    const result = purchaseAbility(ability.id)
    setMessage(result === 'purchased' ? `¡${ability.name} ya es tuya!` : result === 'insufficient-funds' ? 'No tienes tokens suficientes todavía.' : 'Ya has adquirido esta habilidad.')
  }

  return (
    <div className="page-wrap">
      <PageHeading eyebrow="EL GREMIO DE AVENTUREROS" title="Tienda de habilidades" description="Nuevos poderes para superar desafíos a tu manera." action={<Link to="/home" className="button button--secondary">← Volver al refugio</Link>} />
      <div className="shop-balance"><div className="shop-balance-icon">✧</div><div><span className="eyebrow">TU BOLSA DE AVENTURERO</span><strong>{character.tokens} <small>tokens</small></strong></div><p>Usa tus tokens para aprender habilidades exclusivas de tu clase.</p></div>
      <div className="class-selector"><span className="eyebrow">ELIGE UNA CLASE</span><div>{Object.values(CHARACTER_CLASSES).map((name) => <button key={name} onClick={() => { setClassName(name); setMessage('') }} className={className === name ? 'is-selected' : ''}><span>{classIcons[name]}</span>{name}{className === name && <i>✓</i>}</button>)}</div></div>
      <div className="shop-heading"><div><span className="eyebrow">PODERES DE {className.toUpperCase()}</span><h2>Habilidades exclusivas</h2><p>Elige las habilidades que mejor acompañen tu aventura.</p></div><span className="shop-class-emblem">{classIcons[className]}</span></div>
      <div className="ability-grid">{abilities.map((ability, index) => {
        const acquired = character.unlockedAbilities.includes(ability.id)
        const canAfford = character.tokens >= ability.price
        return <Panel key={ability.id} className={`ability-card ability-card--${index + 1} ${acquired ? 'is-acquired' : ''}`}><div className="ability-card-art"><span>{ability.icon}</span><small>✦ HABILIDAD {index + 1}</small></div><div className="ability-card-copy"><span className="eyebrow">{className}</span><h3>{ability.name}</h3><p>{ability.description}</p><div className="ability-effect"><span>✧</span><div><small>EFECTO EN COMBATE</small><strong>{ability.effect}</strong></div></div><div className="ability-buy-row"><span className="ability-price">✧ <strong>{ability.price}</strong> tokens</span><Button variant={acquired ? 'owned' : 'primary'} disabled={acquired || !canAfford} onClick={() => buyAbility(ability)}>{acquired ? '✓ Adquirida' : canAfford ? 'Aprender' : 'Tokens insuficientes'}</Button></div></div></Panel>
      })}</div>
      {message && <div className="shop-message" role="status">{message}</div>}
    </div>
  )
}
