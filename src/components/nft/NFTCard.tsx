
import { Link } from '@tanstack/react-router'
import type { NFT } from '../../types/nft'

interface NFTCardProps {
  nft: NFT
}

function NFTCard({ nft }: NFTCardProps) {
  if (!nft) {
    return null
  }

  return (
    <Link
      to="/nfts/$id"
      params={{ id: nft.id }}
      className="block"
    >

      <article className="group overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={nft.image}
            alt={nft.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="space-y-3 p-4">
          <div>
            <p className="text-xs text-muted-foreground">
              {nft.collection}
            </p>

            <h3 className="mt-1 text-lg font-semibold">
              {nft.name}
            </h3>
          </div>

          <p className="text-sm text-muted-foreground">
            Criado por {nft.creator}
          </p>

          <div className="flex items-center justify-between border-t pt-3">
            <span className="text-sm text-muted-foreground">
              Preço
            </span>

            <span className="font-bold">
              {nft.price}
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default NFTCard
