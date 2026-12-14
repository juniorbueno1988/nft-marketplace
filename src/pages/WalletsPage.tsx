
import { useEffect, useState } from 'react'
import {
  getCurrentUser,
  updateCurrentUser,
} from '../services/user'

interface Wallet {
  id: string
  name: string
  address: string
  isPrimary: boolean
}

const WALLET_STORAGE_KEY = 'nft-marketplace-wallets'

function loadWallets(userId: string | null): Wallet[] {
  if (!userId) return []

  const userStorageKey = `${WALLET_STORAGE_KEY}-${userId}`
  const storedUserWallets = localStorage.getItem(userStorageKey)

  if (storedUserWallets) {
    try {
      return JSON.parse(storedUserWallets) as Wallet[]
    } catch {
      localStorage.removeItem(userStorageKey)
    }
  }

  // Migra as carteiras antigas para a conta atual.
  const oldWallets = localStorage.getItem(WALLET_STORAGE_KEY)

  if (oldWallets) {
    try {
      const wallets = JSON.parse(oldWallets) as Wallet[]

      localStorage.setItem(userStorageKey, JSON.stringify(wallets))
      localStorage.removeItem(WALLET_STORAGE_KEY)

      return wallets
    } catch {
      localStorage.removeItem(WALLET_STORAGE_KEY)
    }
  }

  return []
}

function WalletsPage() {
  const currentUser = getCurrentUser()

  const [wallets, setWallets] = useState<Wallet[]>(() =>
    loadWallets(currentUser?.id ?? null),
  )

  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const primaryWallet = wallets.find((wallet) => wallet.isPrimary)

    if (primaryWallet) {
      updateCurrentUser({
        wallet: primaryWallet.address,
      })
    }
  }, [wallets])

  function saveWallets(updatedWallets: Wallet[]) {
    if (!currentUser) return

    const userStorageKey = `${WALLET_STORAGE_KEY}-${currentUser.id}`

    localStorage.setItem(
      userStorageKey,
      JSON.stringify(updatedWallets),
    )

    setWallets(updatedWallets)

    const primaryWallet = updatedWallets.find(
      (wallet) => wallet.isPrimary,
    )

    updateCurrentUser({
      wallet: primaryWallet?.address ?? '',
    })
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedAddress = address.trim()

    const alreadyExists = wallets.some(
      (wallet) =>
        wallet.address.toLowerCase() === normalizedAddress.toLowerCase(),
    )

    if (alreadyExists) {
      setMessage('Essa carteira já está cadastrada.')
      return
    }

    const newWallet: Wallet = {
      id: crypto.randomUUID(),
      name: name.trim(),
      address: normalizedAddress,
      isPrimary: wallets.length === 0,
    }

    saveWallets([...wallets, newWallet])

    setName('')
    setAddress('')
    setMessage('Carteira cadastrada com sucesso!')
  }

  function handleSetPrimary(walletId: string) {
    const updatedWallets = wallets.map((wallet) => ({
      ...wallet,
      isPrimary: wallet.id === walletId,
    }))

    saveWallets(updatedWallets)
    setMessage('Carteira principal atualizada!')
  }

  function handleRemove(walletId: string) {
    const updatedWallets = wallets.filter(
      (wallet) => wallet.id !== walletId,
    )

    if (
      updatedWallets.length > 0 &&
      !updatedWallets.some((wallet) => wallet.isPrimary)
    ) {
      updatedWallets[0] = {
        ...updatedWallets[0],
        isPrimary: true,
      }
    }

    saveWallets(updatedWallets)
    setMessage('Carteira removida com sucesso!')
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 py-8">
      <div>
        <h1 className="text-3xl font-bold">
          Carteiras Digitais
        </h1>

        <p className="mt-2 text-muted-foreground">
          Cadastre e gerencie os endereços das suas carteiras digitais.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border p-6"
      >
        <h2 className="text-xl font-semibold">
          Adicionar carteira
        </h2>

        <div className="space-y-2">
          <label htmlFor="wallet-name" className="text-sm font-medium">
            Nome da carteira
          </label>

          <input
            id="wallet-name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ex.: Minha MetaMask"
            className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="wallet-address" className="text-sm font-medium">
            Endereço da carteira
          </label>

          <input
            id="wallet-address"
            type="text"
            required
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Digite o endereço público da carteira"
            className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90"
        >
          Cadastrar carteira
        </button>

        {message && (
          <p role="status" className="text-center text-sm text-muted-foreground">
            {message}
          </p>
        )}
      </form>

      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold">
            Minhas carteiras
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {wallets.length} carteira(s) cadastrada(s)
          </p>
        </div>

        {wallets.length === 0 ? (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <p className="font-medium">
              Nenhuma carteira cadastrada.
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              Adicione sua primeira carteira utilizando o formulário acima.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {wallets.map((wallet) => (
              <article
                key={wallet.id}
                className="space-y-4 rounded-xl border p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semibold">
                    {wallet.name}
                  </h3>

                  {wallet.isPrimary && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      Carteira principal
                    </span>
                  )}
                </div>

                <p className="break-all text-sm text-muted-foreground">
                  {wallet.address}
                </p>

                <div className="flex flex-wrap gap-3 border-t pt-4">
                  {!wallet.isPrimary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(wallet.id)}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Definir como principal
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemove(wallet.id)}
                    className="text-sm font-medium text-destructive hover:underline"
                  >
                    Remover carteira
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default WalletsPage
