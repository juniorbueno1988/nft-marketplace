
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { loginUser } from '../services/user'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)

  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email || !password) {
      setMessage('Preencha todos os campos.')
      setError(true)
      return
    }

    const success = loginUser(email, password)

    if (!success) {
      setMessage('E-mail ou senha incorretos.')
      setError(true)
      return
    }

    setMessage('Login realizado com sucesso!')
    setError(false)

    navigate({ to: '/' })
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md space-y-6 rounded-xl border p-8">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">
            Bem-vindo de volta!
          </h1>

          <p className="text-sm text-muted-foreground">
            Entre na sua conta para acessar o marketplace.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              E-mail
            </label>

            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="seuemail@exemplo.com"
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Senha
            </label>

            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Digite sua senha"
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90"
          >
            Entrar
          </button>

          {message && (
            <p
              role="status"
              className={`text-center text-sm ${
                error ? 'text-red-500' : 'text-green-600'
              }`}
            >
              {message}
            </p>
          )}
        </form>

        <div className="border-t pt-5 text-center text-sm">
          <p className="text-muted-foreground">
            Ainda não tem uma conta?
          </p>

          <Link
            to="/signup"
            className="mt-2 inline-block font-semibold text-primary hover:underline"
          >
            Criar conta
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
