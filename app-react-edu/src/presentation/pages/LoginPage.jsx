import { useState } from 'react'
import { useGame } from '../hooks/useGame.js'
import { useNavigation } from '../hooks/useNavigation.js'
import { Button } from '../components/UI.jsx'
import { Link } from '../components/Link.jsx'

export function LoginPage() {
  const { signIn } = useGame()
  const { navigate } = useNavigation()
  const [email, setEmail] = useState('luna@aventura.cl')
  const [password, setPassword] = useState('aventura')

  const enter = (event) => {
    event.preventDefault()
    signIn()
    navigate('/home')
  }

  return (
    <div className="auth-page">
      <section className="auth-art">
        <Link to="/home" className="brand brand--light"><span className="brand-mark">✦</span><span><strong>Reino</strong><small>del Saber</small></span></Link>
        <div className="auth-world">
          <div className="moon">☾</div><div className="auth-castle">🏰</div><div className="auth-hero">🧙🏻‍♀️</div>
          <div className="auth-stars">✧ · ✦   ·  ✧</div>
        </div>
        <div className="auth-art-copy"><span className="eyebrow">UNA AVENTURA TE ESPERA</span><h1>Aprende. Explora.<br /><em>Conviértete en leyenda.</em></h1><p>Un reino lleno de misterios matemáticos necesita tu ayuda.</p></div>
        <span className="auth-art-foot">✦  Matemáticas para grandes aventureros  ✦</span>
      </section>
      <section className="auth-form-wrap">
        <form className="auth-form" onSubmit={enter}>
          <span className="eyebrow">BIENVENIDO DE VUELTA</span><h2>Tu aventura continúa</h2><p className="muted">Ingresa y sigue descubriendo el Reino del Saber.</p>
          <label htmlFor="email">Usuario o correo</label>
          <input id="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} />
          <label htmlFor="password">Contraseña</label>
          <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <Button type="submit" className="button--wide">Iniciar sesión <span>→</span></Button>
          <div className="auth-divider"><span>¿Eres nuevo en el reino?</span></div>
          <Button type="button" variant="secondary" className="button--wide" onClick={() => navigate('/character/create')}>Crear cuenta <span>✦</span></Button>
          <div className="demo-note"><span>✧</span><p><strong>Cuenta de prueba</strong><br />luna@aventura.cl · aventura</p></div>
        </form>
      </section>
    </div>
  )
}
