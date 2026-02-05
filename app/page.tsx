import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      {/* Top bar */}
      <header className="w-full border-b border-neutral-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            {/* Logo pequeno (usa <img> para não dar erro de “invalid image”) */}
            <img
              src="/hero.jpg"
              alt="Nutrin"
              className="h-[34px] w-[34px] rounded-full object-contain"
            />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">NUTRIN</div>
              <div className="text-xs text-neutral-600">Saúde em equilíbrio</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/franquia"
              className="rounded-xl bg-[#7A1E1E] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
            >
              Quero saber sobre a franquia
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium text-neutral-700">
              Operação enxuta • Produto validável • Expansão por franquias
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
              NUTRIN: alimentação saudável com padrão, técnica e consistência.
            </h1>

            <p className="mt-4 text-lg text-neutral-700">
              Uma marca de alimentação saudável pensada para escala — com linhas claras, padronização e posicionamento
              de confiança para o público e para parceiros clínicos.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/franquia"
                className="inline-flex items-center justify-center rounded-xl bg-[#7A1E1E] px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
              >
                Quero saber sobre a franquia
              </Link>

              <a
                href="https://wa.me/5591992751971"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
              >
                Falar no WhatsApp (Franquia)
              </a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                <div className="text-xs font-semibold text-neutral-700">Foco</div>
                <div className="mt-1 text-sm text-neutral-600">Operação replicável</div>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                <div className="text-xs font-semibold text-neutral-700">Portfólio</div>
                <div className="mt-1 text-sm text-neutral-600">Linhas por objetivo</div>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                <div className="text-xs font-semibold text-neutral-700">Marca</div>
                <div className="mt-1 text-sm text-neutral-600">Confiança e padrão</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 shadow-sm">
              {/* imagem-marmitas.jpg confirmado */}
              <img
                src="/imagem-marmitas.jpg"
                alt="Linhas NUTRIN"
                className="h-auto w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
            <p className="mt-3 text-xs text-neutral-500">
              Portfólio por linhas (pré, pós, low e high).
            </p>
          </div>
        </div>
      </section>

      {/* Linhas de trabalho (com cintas um pouco menores) */}
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Linhas de trabalho</h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600">
                Quatro linhas, comunicação visual forte e padronização. Ideal para operação replicável e compreensão rápida.
              </p>
            </div>

            <Link
              href="/franquia"
              className="hidden rounded-xl bg-[#7A1E1E] px-4 py-2 text-sm font-semibold text-white hover:opacity-95 sm:inline-flex"
            >
              Ver franquia
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {/* PRÉ */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="flex items-start gap-4">
                <img
                  src="/cinta-pre.jpg"
                  alt="Cinta Pré-Operatório"
                  className="h-[140px] w-[230px] rounded-xl object-cover border border-neutral-200 bg-white"
                />
                <div>
                  <div className="text-sm font-semibold">Pré-Operatório</div>
                  <p className="mt-1 text-sm text-neutral-600">
                    Linha para fases que exigem orientação, leveza e consistência — reforça posicionamento e padrão.
                  </p>
                </div>
              </div>
            </div>

            {/* PÓS */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="flex items-start gap-4">
                <img
                  src="/cinta-pos.jpg"
                  alt="Cinta Pós-Operatório"
                  className="h-[140px] w-[230px] rounded-xl object-cover border border-neutral-200 bg-white"
                />
                <div>
                  <div className="text-sm font-semibold">Pós-Operatório</div>
                  <p className="mt-1 text-sm text-neutral-600">
                    Linha que comunica cuidado e confiança — ótima para relacionamento com profissionais e indicação.
                  </p>
                </div>
              </div>
            </div>

            {/* LOW */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="flex items-start gap-4">
                <img
                  src="/cinta-low.jpg"
                  alt="Cinta Low Carb"
                  className="h-[140px] w-[230px] rounded-xl object-cover border border-neutral-200 bg-white"
                />
                <div>
                  <div className="text-sm font-semibold">Low Carb</div>
                  <p className="mt-1 text-sm text-neutral-600">
                    Linha de alta recorrência e entendimento imediato — fortalece volume e fidelização.
                  </p>
                </div>
              </div>
            </div>

            {/* HIGH */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="flex items-start gap-4">
                <img
                  src="/cinta-high.jpg"
                  alt="Cinta High Carb"
                  className="h-[140px] w-[230px] rounded-xl object-cover border border-neutral-200 bg-white"
                />
                <div>
                  <div className="text-sm font-semibold">High Carb</div>
                  <p className="mt-1 text-sm text-neutral-600">
                    Linha estratégica para objetivos específicos — amplia portfólio e reforça proposta de valor.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA final — só franquia */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-neutral-700">
              Quer entender como isso vira uma operação replicável em uma unidade franqueada?
            </div>
            <Link
              href="/franquia"
              className="inline-flex items-center justify-center rounded-xl bg-[#7A1E1E] px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
            >
              Quero saber sobre a franquia
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} NUTRIN • Saúde em equilíbrio</div>
          <a
            href="https://wa.me/5591992751971"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-neutral-900 hover:underline"
          >
            WhatsApp (Franquia): +55 91 99275-1971
          </a>
        </div>
      </footer>
    </main>
  );
}
