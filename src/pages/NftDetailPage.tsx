
import { useState } from 'react'
import { Link, useParams } from '@tanstack/react-router'
import { nfts } from '../data/nfts'
import { addToCart } from '../services/cart'

function NftDetailPage() {
  const { id } = useParams({ from: '/nfts/$id' })
  const [message, setMessage] = useState('')

  const nft = nfts.find((item) => item.id === id)

  if (!nft) {
    return (
      <div className="space-y-4 py-16 text-center">
        <h1 className="text-2xl font-bold">
          NFT não encontrado
        </h1>

        <Link
          to="/nfts"
          className="text-primary hover:underline"
        >
          Voltar para explorar NFTs
        </Link>
      </div>
    )
  }

function handleAddToCart() {
  if (!nft) {
    return
  }

  const added = addToCart(nft)

  if (added) {
    setMessage('NFT adicionado ao carrinho com sucesso!')
  } else {
    setMessage('Este NFT já está no seu carrinho.')
  }
}

  return (
    <div className="space-y-8">
      <Link
        to="/nfts"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Voltar para NFTs
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border bg-muted">
          <img
            src={nft.image}
            alt={nft.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground">
              {nft.collection}
            </p>

            <h1 className="mt-2 text-4xl font-bold tracking-tight">
              {nft.name}
            </h1>
          </div>

          <p className="leading-relaxed text-muted-foreground">
            {nft.description}
          </p>

          <div className="rounded-xl border p-5">
            <p className="text-sm text-muted-foreground">
              Criado por
            </p>

            <p className="mt-1 font-semibold">
              {nft.creator}
            </p>

            <div className="mt-5 border-t pt-4">
              <p className="text-sm text-muted-foreground">
                Preço atual
              </p>

              <p className="mt-1 text-2xl font-bold">
                {nft.price}
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-6 w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Adicionar ao carrinho
            </button>

            {message && (
              <p
                role="status"
                className="mt-4 text-center text-sm text-muted-foreground"
              >
                {message}
              </p>
            )}
          </div>

          <Link
            to="/cart"
            className="inline-block text-sm font-medium text-primary hover:underline"
          >
            Ir para o carrinho →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NftDetailPage
