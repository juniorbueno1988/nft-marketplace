
import { Link, useParams } from '@tanstack/react-router'
import { nfts } from '../data/nfts'

function NFTDetailsPage() {
  const { nftId } = useParams({ strict: false })

  const nft = nfts.find((item) => item.id === nftId)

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
          </div>
        </div>
      </div>
    </div>
  )
}

export default NFTDetailsPage
