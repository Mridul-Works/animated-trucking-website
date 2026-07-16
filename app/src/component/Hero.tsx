export default function Hero() {
  return (
    <section className="min-h-screen overflow-hidden bg-zinc-950 text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-0">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 backdrop-blur">
              ✨ Building the future with creativity
            </span>

            <h1 className="mt-8 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Create
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}digital experiences
              </span>
              that inspire.
            </h1>

            <p className="mt-6 max-w-xl text-lg text-zinc-400">
              We design and build beautiful, scalable products that combine
              stunning visuals, powerful technology, and unforgettable user
              experiences.
            </p>

            <div className="mt-10 flex gap-4">
              <button className="rounded-full bg-white px-8 py-3 font-medium text-black transition hover:scale-105">
                Get Started →
              </button>

              <button className="rounded-full border border-white/20 bg-white/5 px-8 py-3 backdrop-blur hover:bg-white/10">
                Explore Work
              </button>
            </div>
          </div>


          <div className="relative flex justify-center">
            <div className="h-[420px] w-[420px] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="flex h-full items-center justify-center">
                <div className="h-52 w-52 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-400 blur-sm">
                  <div className="h-full w-full rounded-full bg-zinc-950/40" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}