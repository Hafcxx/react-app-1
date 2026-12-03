import { useState } from 'react'
import { useNavigation } from '../hooks/useNavigation.js'
import { useGame } from '../hooks/useGame.js'
import { Button, PageHeading, Panel } from '../components/UI.jsx'
import { Link } from '../components/Link.jsx'

export function ArenaPage() {
  const { game } = useGame()
  const { navigate } = useNavigation()
  const categories = game.getPracticeCategories()
  const [selectedCategoryId, setSelectedCategoryId] = useState(null)
  const [selectedTopicId, setSelectedTopicId] = useState(null)
  const selectedCategory = categories.find((category) => category.id === selectedCategoryId)
  const selectedTopic = selectedCategory?.topics.find((topic) => topic.id === selectedTopicId)

  return (
    <div className="page-wrap">
      <PageHeading eyebrow="ENTRENA A TU RITMO" title="Arena de práctica" description="Elige un tema, acepta el desafío y gana tokens." action={<Link to="/home" className="button button--secondary">← Volver al refugio</Link>} />
      <div className="arena-hero"><span className="arena-hero-icon">🏟️</span><div><span className="eyebrow">EL CAMPO DE ENTRENAMIENTO</span><h2>¡La práctica hace al maestro!</h2><p>Explora tus temas favoritos sin afectar tu avance en la historia.</p></div><span className="arena-hero-sparkle">✦</span></div>
      {!selectedCategory ? <><div className="section-title section-title--standalone"><div><span className="eyebrow">ESCOGE UN EJE</span><h2>¿Qué quieres practicar?</h2></div></div><div className="arena-category-grid">{categories.map((category, index) => <button key={category.id} className={`arena-category arena-category--${index + 1}`} onClick={() => { setSelectedCategoryId(category.id); setSelectedTopicId(null) }}><span className="arena-category-icon">{category.icon}</span><span className="arena-category-title">{category.name}</span><small>{category.description}</small><span className="arena-category-count">{category.topics.length} {category.topics.length === 1 ? 'tema' : 'temas'} <b>→</b></span></button>)}</div></>
        : <section className="practice-content"><div className="section-title section-title--standalone"><div><span className="eyebrow">{selectedCategory.icon} {selectedCategory.name}</span><h2>Elige un contenido</h2></div><Button variant="text" onClick={() => { setSelectedCategoryId(null); setSelectedTopicId(null) }}>← Volver a categorías</Button></div><div className="practice-topic-grid">{selectedCategory.topics.map((topic) => <button key={topic.id} className={`practice-topic ${selectedTopicId === topic.id ? 'is-selected' : ''}`} onClick={() => setSelectedTopicId(topic.id)}><div className="topic-icon">✧</div><div><span className="eyebrow">{topic.difficulty.toUpperCase()}</span><h3>{topic.name}</h3><p>{topic.description}</p></div><span className="topic-reward">★ {topic.questionCount} ejercicios <b>·</b> ✧ {topic.reward.tokens} tokens</span></button>)}</div>{selectedTopic && <Panel className="practice-start"><div><span className="eyebrow">DESAFÍO SELECCIONADO</span><h3>{selectedTopic.name}</h3><p>{selectedTopic.description}</p></div><Button onClick={() => navigate(`/battle/practice-${selectedTopic.id}`)}>Iniciar práctica <span>⚔</span></Button></Panel>}</section>}
    </div>
  )
}
