
import { useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from '@tanstack/react-router'
import {
  getCurrentUser,
  logoutUser,
  type User,
} from '../services/user'

const navLinkClass =
  'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground'

function MainLayout() {
  const [user, setUser] = useState<User | null>(() => getCurrentUser())
  const navigate = useNavigate()

  useEffect(() => {
    function handleAuthChange() {
      setUser(getCurrentUser())
    }

    window.addEventListener('auth-change', handleAuthChange)

    return () => {
      window.removeEventListener('auth-change', handleAuthChange)
    }
  }, [])

  function handleLogout() {
    logoutUser()
    navigate({ to: '/' })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight"
          >
            NFT Marketplace
          </Link>

          <nav
            aria-label="Navegação principal"
            className="flex flex-wrap items-center gap-2"
          >
            <Link
              to="/nfts"
              className={navLinkClass}
              activeProps={{
                className: 'bg-accent text-accent-foreground',
              }}
            >
              Explorar NFTs
            </Link>

            <Link
              to="/cart"
              className={navLinkClass}
              activeProps={{
                className: 'bg-accent text-accent-foreground',
              }}
            >
              Carrinho
            </Link>

            <Link
              to="/wallets"
              className={navLinkClass}
              activeProps={{
                className: 'bg-accent text-accent-foreground',
              }}
            >
              Carteiras
            </Link>

            {user ? (
              <>
                <Link
                  to="/profile"
                  className={navLinkClass}
                  activeProps={{
                    className: 'bg-accent text-accent-foreground',
                  }}
                >
                  Olá, {user.name}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground transition-opacity hover:opacity-90"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/profile"
                  className={navLinkClass}
                  activeProps={{
                    className: 'bg-accent text-accent-foreground',
                  }}
                >
                  Meu perfil
                </Link>

                <Link
                  to="/login"
                  className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  activeProps={{
                    className: 'opacity-80',
                  }}
                >
                  Entrar
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
