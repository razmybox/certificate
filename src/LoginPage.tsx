import { useState } from 'react'
import './App.css'
import logoUrl from './assets/logo.png'

function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const canSignIn = username.trim().length > 0 && password.length > 0

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <img
          className="company-logo"
          src={logoUrl}
          alt="Arbrit Safety & Engineering Solutions"
        />

        <h1 id="login-title">Certificates &amp; accounts</h1>
        <p className="login-caption">Sign in with your username</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button className="sign-in-button" type="submit" disabled={!canSignIn}>
            Sign in
          </button>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
