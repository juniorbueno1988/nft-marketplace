
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import {
  getCurrentUser,
  updateCurrentUser,
  type User,
} from '../services/user'

function ProfilePage() {
  const [profile, setProfile] = useState<User | null>(() =>
    getCurrentUser(),
  )

  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target

    setProfile((currentProfile) => {
      if (!currentProfile) return null

      return {
        ...currentProfile,
        [name]: value,
      }
    })

    setMessage('')
    setError(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!profile) return

    const updated = updateCurrentUser({
      name: profile.name,
      email: profile.email,
      bio: profile.bio,
    })

    if (!updated) {
      setMessage('Este e-mail já está sendo utilizado por outra conta.')
      setError(true)
      return
    }

    setProfile(getCurrentUser())
    setMessage('Perfil atualizado com sucesso!')
    setError(false)
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <h1 className="text-3xl font-bold">Meu Perfil</h1>

        <p className="mt-4 text-muted-foreground">
          Você precisa entrar na sua conta para visualizar seu perfil.
        </p>

        <Link
          to="/login"
          className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90"
        >
          Fazer login
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8 py-8">
      <div>
        <h1 className="text-3xl font-bold">Meu Perfil</h1>

        <p className="mt-2 text-muted-foreground">
          Gerencie suas informações pessoais e visualize sua carteira principal.
        </p>
      </div>

      <div className="flex items-center gap-4 rounded-xl border p-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
          {profile.name
            ? profile.name.charAt(0).toUpperCase()
            : '?'}
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            {profile.name || 'Novo usuário'}
          </h2>

          <p className="text-sm text-muted-foreground">
            {profile.email}
          </p>
        </div>
      </div>

      <section className="space-y-4 rounded-xl border p-6">
        <div>
          <h2 className="text-xl font-semibold">Carteira principal</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Esta é a carteira definida como principal na sua conta.
          </p>
        </div>

        {profile.wallet ? (
          <p className="break-all rounded-lg bg-muted p-4 text-sm">
            {profile.wallet}
          </p>
        ) : (
          <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            Você ainda não cadastrou uma carteira principal.
          </p>
        )}

        <Link
          to="/wallets"
          className="inline-block text-sm font-semibold text-primary hover:underline"
        >
          Gerenciar minhas carteiras
        </Link>
      </section>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border p-6"
      >
        <h2 className="text-xl font-semibold">
          Informações pessoais
        </h2>

        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Nome completo
          </label>

          <input
            id="name"
            name="name"
            type="text"
            required
            value={profile.name}
            onChange={handleChange}
            placeholder="Digite seu nome"
            className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            E-mail
          </label>

          <input
            id="email"
            name="email"
            type="email"
            required
            value={profile.email}
            onChange={handleChange}
            placeholder="seuemail@exemplo.com"
            className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="bio" className="text-sm font-medium">
            Sobre você
          </label>

          <textarea
            id="bio"
            name="bio"
            rows={4}
            value={profile.bio}
            onChange={handleChange}
            placeholder="Conte um pouco sobre você..."
            className="w-full resize-y rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90"
        >
          Salvar alterações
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
    </div>
  )
}

export default ProfilePage
