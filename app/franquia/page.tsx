"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export default function FranquiaPage() {
  const whatsappNumber = "5591992751971";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [profile, setProfile] = useState("Investidor");

  const message = useMemo(() => {
    const parts = [
      "Olá! Quero receber a apresentação oficial da franquia NUTRIN.",
      name ? `Nome: ${name}` : null,
      phone ? `WhatsApp: ${phone}` : null,
      city ? `Cidade: ${city}` : null,
      profile ? `Perfil: ${profile}` : null,
      "Pode me enviar o material e os próximos passos?",
    ].filter(Boolean);

    return parts.join("\n");
  }, [name, phone, city, profile]);

  const waLink = useMemo(() => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }, [whatsappNumber, message]);

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* HEADER */}
      <header className="w-full border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-neutral-200 bg-white">
              <Image
                src="/hero.jpg"
                alt="Logo NUTRIN"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="text-xl font-semibold tracking-wide">NUTRIN</div>
              <div className="text-xs text-neutral-600">Saúde em equilíbrio</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="rounded-xl border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
            >
              Voltar ao site
            </a>
            <a
              href={waLink}
              className="rounded-xl bg-[#7A1E1E] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              Falar com expansão
            </a>
          </div>
        </div>
      </header>

      {/* HERO BAND (impacto premium) */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        {/* fundo vinho com textura sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#7A1E1E] via-[#6A1A1A] to-[#2A0E0E]" />
        <div className="absolute inset-0 opacity-25 [background:radial-gradient(1000px_circle_at_20%_10%,rgba(255,255,255,0.18),transparent_55%),radial-gradient(900px_circle_at_80%_40%,rgba(255,255,255,0.12),transparent_60%)]" />
        <div className="absolute inset-0 opacity-20 [background:linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px]" />

        <div className="relative mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 ring-1 ring-white/15">
                Expansão • Franquia NUTRIN
              </p>

              <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                Franquia NUTRIN:
                <br />
                padrão, processo e recorrência
                <br />
                no mercado de alimentação saudável.
              </h1>

              <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">
                Uma marca de <span className="font-semibold text-white">alimentação saudável e funcional</span>,
                com linhas comunicáveis (pré-operatório, pós-operatório, low carb e high carb).
                O foco é construir uma rede com{" "}
                <span className="font-semibold text-white">consistência e reputação</span>.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#form"
                  className="rounded-xl bg-white px-6 py-3 text-center text-sm font-semibold text-[#7A1E1E] hover:opacity-95"
                >
                  Receber apresentação oficial
                </a>

                <a
                  href="#processo"
                  className="rounded-xl bg-white/10 px-6 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"
                >
                  Ver etapas do processo
                </a>
              </div>

              <div className="mt-5 text-xs text-white/80">
                WhatsApp: <span className="font-semibold text-white">91 99275-1971</span> • Instagram:{" "}
                <span className="font-semibold text-white">@nutrin.br</span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Padrão", "processos definidos"],
                  ["Recorrência", "demanda constante"],
                  ["Marca", "posicionamento premium"],
                  ["Escala", "modelo replicável"],
                ].map(([t, d]) => (
                  <div
                    key={t}
                    className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15"
                  >
                    <div className="text-sm font-semibold text-white">{t}</div>
                    <div className="mt-1 text-xs text-white/80">{d}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CARD VISUAL (sobre fundo vinho) */}
            <div className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/15">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-neutral-200 bg-white">
                    <Image
                      src="/hero.jpg"
                      alt="NUTRIN"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="leading-tight">
                    <div className="text-sm font-semibold">NUTRIN</div>
                    <div className="text-xs text-neutral-600">
                      Alimentação saudável • Linhas funcionais
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    ["Pré-operatório", "Linha clínica"],
                    ["Pós-operatório", "Recuperação equilibrada"],
                    ["Low Carb", "Estratégia metabólica"],
                    ["High Carb", "Performance"],
                  ].map(([a, b]) => (
                    <div
                      key={a}
                      className="rounded-2xl border border-neutral-200 p-4"
                    >
                      <div className="text-sm font-semibold">{a}</div>
                      <div className="mt-1 text-xs text-neutral-600">{b}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-neutral-50 p-4 text-xs text-neutral-700">
                  <span className="font-semibold">Padrão e previsibilidade</span>{" "}
                  para operar com confiança e escalar com consistência.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERFIL IDEAL */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Perfil ideal do franqueado
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-700">
                A NUTRIN é indicada para quem busca um negócio com processo e consistência.
                Não é “aventura”. É construção.
              </p>

              <div className="mt-6 grid gap-4">
                {[
                  {
                    t: "Mentalidade de gestão",
                    d: "Você valoriza padrão, rotina e controle — e não improviso.",
                  },
                  {
                    t: "Foco em execução",
                    d: "Você segue processos, mede resultados e ajusta com disciplina.",
                  },
                  {
                    t: "Interesse em saúde e qualidade",
                    d: "Você entende que confiança e reputação sustentam recorrência.",
                  },
                  {
                    t: "Compromisso com consistência",
                    d: "Você quer um negócio replicável, com previsibilidade.",
                  },
                ].map((x) => (
                  <div
                    key={x.t}
                    className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm"
                  >
                    <div className="text-base font-semibold">{x.t}</div>
                    <div className="mt-2 text-sm text-neutral-700">{x.d}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold">
                A franquia NÃO é para você se…
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-neutral-800">
                {[
                  "Busca retorno rápido sem estrutura e sem rotina.",
                  "Quer operar sem padrões e sem controle.",
                  "Não tem disponibilidade para executar com consistência no início.",
                  "Quer “inventar” fora do modelo em vez de seguir processo.",
                ].map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-2 inline-block h-2 w-2 rounded-full bg-neutral-400" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#form"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#7A1E1E] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Ver se eu me encaixo no perfil
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ETAPAS */}
      <section id="processo" className="bg-neutral-50 border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="text-2xl font-semibold tracking-tight">
            Etapas do processo de expansão
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-neutral-700">
            Clareza reduz indecisão. Processo simples, objetivo e guiado.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                t: "1) Cadastro rápido",
                d: "Você envia seus dados e recebe o material oficial.",
              },
              {
                t: "2) Conversa de alinhamento",
                d: "Entendemos perfil, cidade e objetivos.",
              },
              {
                t: "3) Análise de viabilidade",
                d: "Validamos cenário e plano de implantação.",
              },
              {
                t: "4) Implantação guiada",
                d: "Checklist, treinamento e início com padrão.",
              },
            ].map((x) => (
              <div
                key={x.t}
                className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <div className="text-base font-semibold">{x.t}</div>
                <div className="mt-2 text-sm text-neutral-700">{x.d}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="text-lg font-semibold">
              Quer receber o material agora?
            </div>
            <p className="mt-2 text-sm text-neutral-700">
              Preencha o cadastro e envie a mensagem pronta no WhatsApp.
            </p>

            <a
              href="#form"
              className="mt-5 inline-flex rounded-xl bg-[#7A1E1E] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Ir para o cadastro
            </a>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="form" className="bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Receber apresentação oficial
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-700">
                Preencha o cadastro e clique em enviar. Você será direcionado ao WhatsApp
                com a mensagem pronta — simples e rápido.
              </p>

              <div className="mt-6 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm">
                <div className="text-sm font-semibold">Resumo rápido</div>
                <div className="mt-3 grid gap-3 text-sm text-neutral-800">
                  <div className="rounded-2xl bg-white p-4 border border-neutral-200">
                    <div className="font-semibold">O que você recebe</div>
                    <div className="mt-1 text-neutral-700">
                      Apresentação oficial + próximos passos + critérios de expansão.
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white p-4 border border-neutral-200">
                    <div className="font-semibold">Tempo</div>
                    <div className="mt-1 text-neutral-700">
                      Cadastro em 30 segundos. Conversa de alinhamento rápida.
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white p-4 border border-neutral-200">
                    <div className="font-semibold">Decisão</div>
                    <div className="mt-1 text-neutral-700">
                      Você avalia com clareza e decide com calma.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold">Cadastro rápido</div>

              <div className="mt-4 grid gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-700">
                    Nome
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#7A1E1E]"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700">
                    WhatsApp
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#7A1E1E]"
                    placeholder="(DDD) número"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700">
                    Cidade
                  </label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#7A1E1E]"
                    placeholder="Sua cidade"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700">
                    Perfil
                  </label>
                  <select
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#7A1E1E]"
                  >
                    <option>Investidor</option>
                    <option>Empresário</option>
                    <option>Profissional da saúde</option>
                    <option>Primeiro negócio</option>
                  </select>
                </div>
              </div>

              <a
                href={waLink}
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#7A1E1E] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Enviar e falar com a expansão
              </a>

              <div className="mt-3 text-xs text-neutral-600">
                WhatsApp: <span className="font-semibold">91 99275-1971</span> • Instagram:{" "}
                <span className="font-semibold">@nutrin.br</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="text-2xl font-semibold tracking-tight">
            Perguntas frequentes
          </h2>

          <div className="mt-8 grid gap-4">
            {[
              {
                q: "Preciso ter experiência com cozinha?",
                a: "Não é obrigatório. O modelo prioriza gestão e execução de processos. A operação é padronizada e o treinamento é estruturado.",
              },
              {
                q: "A NUTRIN é só marmita?",
                a: "A NUTRIN é uma marca de alimentação saudável. As marmitas são o principal nicho atual, com linhas funcionais claras.",
              },
              {
                q: "Como eu recebo a apresentação?",
                a: "Preencha o cadastro e clique em enviar. Você será direcionado ao WhatsApp com a mensagem pronta.",
              },
              {
                q: "Qual é o próximo passo após receber o material?",
                a: "Uma conversa de alinhamento para entender cidade, perfil e viabilidade. A partir disso, definimos o plano de implantação.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm"
              >
                <div className="text-base font-semibold">{item.q}</div>
                <div className="mt-2 text-sm text-neutral-700">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">
                  Pronto para avaliar sua franquia NUTRIN?
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-neutral-700">
                  Receba o material oficial e avance com clareza: processo, padrão e próximos passos.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <a
                  href="#form"
                  className="rounded-xl bg-[#7A1E1E] px-6 py-3 text-center text-sm font-semibold text-white hover:opacity-90"
                >
                  Receber apresentação
                </a>
                <a
                  href={waLink}
                  className="rounded-xl border border-neutral-300 px-6 py-3 text-center text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
                >
                  Falar agora no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-neutral-600">
          © {new Date().getFullYear()} NUTRIN — Saúde em equilíbrio • WhatsApp: 91 99275-1971
        </div>
      </footer>
    </main>
  );
}
