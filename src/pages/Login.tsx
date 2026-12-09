import { useState } from 'react'
import type { FormEvent } from 'react'
import { Activity, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { supabase } from '../supabaseClient'
import '../styles/Login.css'

type AuthMode = 'sign-in' | 'sign-up'
type Feedback = { kind: 'success' | 'error'; message: string } | null

interface LoginProps {
  onAuthenticated?: () => void
}

export function Login({ onAuthenticated }: LoginProps) {
  const [mode, setMode] = useState<AuthMode>('sign-in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [feedback, setFeedback] = useState<Feedback>(null)

  const isSignUp = mode === 'sign-up'

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode)
    setFeedback(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback(null)
    setIsLoading(true)

    try {
      const { data, error } = isSignUp
        ? await supabase.auth.signUp({ email: email.trim(), password })
        : await supabase.auth.signInWithPassword({ email: email.trim(), password })

      if (error) {
        throw error
      }

      if (data.session) {
        setFeedback({
          kind: 'success',
          message: isSignUp ? 'Your account is ready.' : "You're signed in.",
        })
        onAuthenticated?.()
        return
      }

      if (!isSignUp) {
        throw new Error('Your sign-in did not start a session. Please try again.')
      }

      setFeedback({
        kind: 'success',
        message: 'If an account can be created for this email, you’ll receive a confirmation message shortly.',
      })
    } catch (error) {
      setFeedback({
        kind: 'error',
        message: error instanceof Error
          ? error.message
          : 'We couldn’t complete that request. Please try again.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section aria-labelledby="login-title" className="login-card">
        <a aria-label="Clario home" className="login-brand" href="/">
          <span className="login-brand-mark"><Activity aria-hidden="true" size={19} strokeWidth={2.5} /></span>
          <span>clario</span>
        </a>

        <div className="login-intro">
          <h1 id="login-title">{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
          <p>
            {isSignUp
              ? 'Set up your Clario account with your email.'
              : 'Sign in to continue to your store overview.'}
          </p>
        </div>

        <div aria-label="Account access" className="login-mode-switch" role="group">
          <button
            aria-pressed={!isSignUp}
            className={!isSignUp ? 'login-mode-button login-mode-button--active' : 'login-mode-button'}
            onClick={() => changeMode('sign-in')}
            type="button"
          >
            Sign In
          </button>
          <button
            aria-pressed={isSignUp}
            className={isSignUp ? 'login-mode-button login-mode-button--active' : 'login-mode-button'}
            onClick={() => changeMode('sign-up')}
            type="button"
          >
            Sign Up
          </button>
        </div>

        <form className="login-form" onSubmit={(event) => { void handleSubmit(event) }}>
          <label className="login-field">
            <span>Email</span>
            <span className="login-input-wrap">
              <Mail aria-hidden="true" className="login-field-icon" size={17} />
              <input
                autoComplete="email"
                autoCapitalize="none"
                disabled={isLoading}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setFeedback(null)
                }}
                placeholder="you@company.com"
                required
                type="email"
                value={email}
              />
            </span>
          </label>

          <label className="login-field">
            <span>Password</span>
            <span className="login-input-wrap">
              <LockKeyhole aria-hidden="true" className="login-field-icon" size={17} />
              <input
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                disabled={isLoading}
                minLength={isSignUp ? 6 : undefined}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setFeedback(null)
                }}
                placeholder={isSignUp ? 'At least 6 characters' : 'Enter your password'}
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
              />
              <button
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="login-password-toggle"
                disabled={isLoading}
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                {showPassword
                  ? <EyeOff aria-hidden="true" size={17} />
                  : <Eye aria-hidden="true" size={17} />}
              </button>
            </span>
          </label>

          {feedback && (
            <p aria-live="polite" className={`login-feedback login-feedback--${feedback.kind}`} role="status">
              {feedback.message}
            </p>
          )}

          <button aria-busy={isLoading} className="login-submit" disabled={isLoading} type="submit">
            {isLoading
              ? (isSignUp ? 'Creating account…' : 'Signing in…')
              : (isSignUp ? 'Create account' : 'Sign in')}
          </button>
        </form>

        <p className="login-footer">
          {isSignUp ? 'Already have an account?' : 'New to Clario?'}{' '}
          <button
            className="login-text-button"
            disabled={isLoading}
            onClick={() => changeMode(isSignUp ? 'sign-in' : 'sign-up')}
            type="button"
          >
            {isSignUp ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </section>

      <a className="login-back-link" href="/">Back to dashboard</a>
    </main>
  )
}
