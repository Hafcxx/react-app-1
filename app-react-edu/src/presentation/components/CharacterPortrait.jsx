import goblinPortrait from '../../assets/characters/duende.png'
import swordsmanPortrait from '../../assets/characters/espadachin.png'
import golemPortrait from '../../assets/characters/golem.png'
import guardPortrait from '../../assets/characters/guardia.png'
import magePortrait from '../../assets/characters/maga.png'
import trollPortrait from '../../assets/characters/trol.png'

const portraits = {
  luna: magePortrait,
  pipo: goblinPortrait,
  golem: golemPortrait,
  guardia: guardPortrait,
  espadachin: swordsmanPortrait,
  trol: trollPortrait,
}

export function CharacterPortrait({ id, alt = '', className = '' }) {
  const src = portraits[id]

  if (!src) {
    return <span className={`${className} portrait-fallback`} aria-hidden={alt ? undefined : 'true'}>{id}</span>
  }

  return <img className={`${className} portrait-image`} src={src} alt={alt} />
}
