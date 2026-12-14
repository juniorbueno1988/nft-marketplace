
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import {
  clearCart,
  getCart,
  removeFromCart,
} from '../services/cart'

function CartPage() {
  const [items, setItems] = useState(getCart())

  const total = items.reduce((sum, nft) => {
    return sum + Number.parseFloat(nft.price)
  }, 0)

  function handleRemove(nftId: string) {
    removeFromCart(nftId)
    setItems(getCart())
  }

  function handleClearCart() {
    clearCart()
    setItems([])
  }

  if (items.length === 0) {
    return (
      <div className="space-y-6 py-16 text-center">
        <h1 className="text-3xl font-bold">
          Seu carrinho está vazio
        </h1>

        <p className="text-muted-foreground">
          Explore nossa coleção e encontre NFTs para adicionar ao carrinho.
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
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Meu carrinho
          </h1>

          <p className="mt-2 text-muted-foreground">
            {items.length} NFT(s) no carrinho
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearCart}
          className="text-sm font-medium text-destructive hover:underline"
        >
          Limpar carrinho
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {items.map((nft) => (
            <article
              key={nft.id}
              className="flex flex-col gap-4 rounded-xl border p-4 sm:flex-row"
            >
              <img
                src={nft.image}
                alt={nft.name}
                className="h-32 w-full rounded-lg object-cover sm:w-32"
              />

              <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {nft.collection}
                  </p>

                  <h2 className="text-lg font-semibold">
                    {nft.name}
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    Criado por {nft.creator}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <p className="font-bold">
                    {nft.price}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleRemove(nft.id)}
                    className="text-sm text-destructive hover:underline"
                  >
                    Remover
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit space-y-5 rounded-xl border p-5">
          <h2 className="text-xl font-semibold">
            Resumo do pedido
          </h2>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              Quantidade de NFTs
            </span>

            <span>{items.length}</span>
          </div>

          <div className="flex justify-between border-t pt-4">
            <span className="font-semibold">
              Total
            </span>

            <span className="text-xl font-bold">
              {total.toFixed(2)} ETH
            </span>
          </div>

          <Link
            to="/checkout"
            className="block w-full rounded-lg bg-primary px-5 py-3 text-center font-semibold text-primary-foreground hover:opacity-90"
          >
            Continuar compra
          </Link>
        </aside>
      </div>
    </div>
  )
}

export default CartPage
