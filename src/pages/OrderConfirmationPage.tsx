
import { Link } from '@tanstack/react-router'

interface Order {
  name: string
  email: string
  wallet: string
  items: {
    id: string
    name: string
    image: string
    price: string
    collection: string
  }[]
  total: string
  date: string
}

function OrderConfirmationPage() {
  const storedOrder = localStorage.getItem('nft-marketplace-order')

  const order: Order | null = storedOrder
    ? JSON.parse(storedOrder) as Order
    : null

  if (!order) {
    return (
      <div className="space-y-6 py-16 text-center">
        <h1 className="text-3xl font-bold">
          Nenhum pedido encontrado
        </h1>

        <p className="text-muted-foreground">
          Você ainda não realizou um pedido.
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

  const formattedDate = new Date(order.date).toLocaleString('pt-BR')

  return (
    <div className="mx-auto max-w-3xl space-y-8 py-8">
      <div className="space-y-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
          ✓
        </div>

        <h1 className="text-3xl font-bold">
          Pedido confirmado!
        </h1>

        <p className="text-muted-foreground">
          Obrigado pela sua compra, {order.name}!
        </p>

        <p className="text-sm text-muted-foreground">
          Esta é uma confirmação de compra simulada.
        </p>
      </div>

      <section className="space-y-4 rounded-xl border p-6">
        <h2 className="text-xl font-semibold">
          Dados do pedido
        </h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Comprador</span>
            <span className="font-medium">{order.name}</span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">E-mail</span>
            <span className="font-medium">{order.email}</span>
          </div>

          <div className="space-y-1">
            <span className="text-muted-foreground">Carteira digital</span>
            <p className="break-all font-medium">{order.wallet}</p>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Data</span>
            <span className="font-medium">{formattedDate}</span>
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-xl border p-6">
        <h2 className="text-xl font-semibold">
          NFTs do pedido
        </h2>

        {order.items.map((nft) => (
          <div
            key={nft.id}
            className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0"
          >
            <img
              src={nft.image}
              alt={nft.name}
              className="h-16 w-16 rounded-lg object-cover"
            />

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{nft.name}</h3>

              <p className="text-sm text-muted-foreground">
                {nft.collection}
              </p>
            </div>

            <span className="font-semibold">
              {nft.price}
            </span>
          </div>
        ))}

        <div className="flex justify-between border-t pt-4">
          <span className="font-semibold">Total do pedido</span>

          <span className="text-xl font-bold">
            {order.total} ETH
          </span>
        </div>
      </section>

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to="/nfts"
          className="rounded-lg bg-primary px-6 py-3 text-center font-semibold text-primary-foreground hover:opacity-90"
        >
          Continuar explorando
        </Link>

        <Link
          to="/"
          className="rounded-lg border px-6 py-3 text-center font-semibold hover:bg-muted"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  )
}

export default OrderConfirmationPage
