
import { useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { getCart } from '../services/cart'

function CheckoutPage() {
  const navigate = useNavigate()
  const [items] = useState(getCart())
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [wallet, setWallet] = useState('')

  const total = items.reduce((sum, nft) => {
    return sum + Number.parseFloat(nft.price)
  }, 0)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (items.length === 0) {
      return
    }

    const order = {
      name,
      email,
      wallet,
      items,
      total: total.toFixed(2),
      date: new Date().toISOString(),
    }

    localStorage.setItem(
      'nft-marketplace-order',
      JSON.stringify(order),
    )

    navigate({ to: '/order-confirmation' })
  }

  if (items.length === 0) {
    return (
      <div className="space-y-6 py-16 text-center">
        <h1 className="text-3xl font-bold">
          Seu carrinho está vazio
        </h1>

        <p className="text-muted-foreground">
          Adicione NFTs ao carrinho antes de continuar.
        </p>

        <Link
          to="/nfts"
          className="inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90"
        >
          Explorar NFTs
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Finalizar compra
        </h1>

        <p className="mt-2 text-muted-foreground">
          Confira seu pedido e preencha seus dados.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl border p-6"
        >
          <h2 className="text-xl font-semibold">
            Dados do comprador
          </h2>

          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Nome completo
            </label>

            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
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
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="seuemail@exemplo.com"
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="wallet" className="text-sm font-medium">
              Endereço da carteira digital
            </label>

            <input
              id="wallet"
              type="text"
              required
              value={wallet}
              onChange={(event) => setWallet(event.target.value)}
              placeholder="Digite o endereço da sua carteira"
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Confirmar pedido
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Esta é uma simulação de checkout. Nenhum pagamento real será realizado.
          </p>
        </form>

        <aside className="h-fit space-y-5 rounded-xl border p-6">
          <h2 className="text-xl font-semibold">
            Resumo do pedido
          </h2>

          <div className="space-y-4">
            {items.map((nft) => (
              <div
                key={nft.id}
                className="flex items-center gap-3"
              >
                <img
                  src={nft.image}
                  alt={nft.name}
                  className="h-14 w-14 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">
                    {nft.name}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {nft.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between border-t pt-4">
            <span className="font-semibold">Total</span>

            <span className="text-xl font-bold">
              {total.toFixed(2)} ETH
            </span>
          </div>

          <Link
            to="/cart"
            className="block text-center text-sm text-primary hover:underline"
          >
            Voltar ao carrinho
          </Link>
        </aside>
      </div>
    </div>
  )
}

export default CheckoutPage
