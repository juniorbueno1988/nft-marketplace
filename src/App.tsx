
import { Link } from '@tanstack/react-router'

function App() {
  return (
    <div className="space-y-16">
      <section className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-violet-950 via-indigo-950 to-slate-950 px-6 py-16 text-center text-white">
        <span className="mb-4 rounded-full border border-white/20 px-4 py-2 text-sm text-violet-200">
          Descubra o universo dos NFTs
        </span>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Encontre ativos digitais únicos
        </h1>

        <p className="mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
          Explore coleções digitais, descubra novos artistas e encontre
          NFTs exclusivos em um só lugar.
        </p>

        <Link
          to="/nfts"
          className="mt-8 rounded-lg bg-white px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-violet-100"
        >
          Explorar NFTs
        </Link>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            NFTs em destaque
          </h2>

          <p className="mt-2 text-muted-foreground">
            Em breve, você poderá descobrir nossas coleções selecionadas.
          </p>
        </div>

        <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed">
          <p className="text-sm text-muted-foreground">
            Estamos preparando novidades para você.
          </p>
        </div>
      </section>
    </div>
  )
}

export default App
