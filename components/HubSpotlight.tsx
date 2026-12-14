import { HUB_URL, RATES, brl } from "@/lib/site";

const tiers = [
  {
    key: "residencial" as const,
    label: "Tarefas residenciais",
    img: "/hero-person.jpg",
    alt: "Pessoa gravando tarefas em casa",
    examples: ["Cozinhar", "Lavar louça", "Dobrar roupas", "Organizar", "Limpeza"],
  },
  {
    key: "comercial" as const,
    label: "Tarefas comerciais",
    img: "/worker-tech.jpg",
    alt: "Profissional em ambiente de trabalho",
    examples: ["Elétrica", "Paisagismo", "Costura", "Climatização", "Inspeção"],
  },
];

const videos = [
  { id: "cjQNlW67_os", title: "Como gravar e evitar rejeições" },
  { id: "rdjhmFXLUGM", title: "Pagamentos e saques na HUB" },
];

export default function HubSpotlight() {
  return (
    <section id="hub" className="section overflow-hidden">
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]"
        aria-hidden
      />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow bg-emerald-50 text-emerald-700">
              ★ Plataforma em destaque
            </span>
            <h2 className="h2">
              HUB.xyz: destaque da comunidade.
            </h2>
            <p className="lead">
              Atualização verificada em 14/12/2026. O Hub Work lista 15 tarefas em 14 setores. O FAQ informa R$ 35 por
              hora e bônus diário de até R$ 50 para quem completa 6 horas. Os valores variam por tarefa e aprovação.
            </p>
          </div>
          <a href={HUB_URL} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
            Criar minha conta na HUB
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7-7 7M21 12H3" />
            </svg>
          </a>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Campanha Hub Work</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Faixas divulgadas por setor: <strong>R$ 30 a R$ 67,50/h</strong>. A taxa de R$ 35/h aparece no FAQ
              aprovado da plataforma; bônus diário de até R$ 50 ao atingir 6h. Prazo não informado publicamente.
            </p>
            <p className="mt-3 text-xs text-slate-500">15 tarefas · 14 setores · valores sujeitos à tarefa e validação</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">HubEgo-100K · Release #3</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              O Hub anunciou o lançamento em 7/dez. O material foi publicado sob licença CC BY 4.0.
            </p>
            <p className="mt-3 text-xs text-slate-500">Anúncio: 7/12/2026</p>
          </article>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {tiers.map((t) => {
            const r = RATES[t.key];
            return (
              <article key={t.key} className="card group overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={t.img}
                    alt={t.alt}
                    className="h-full w-full object-cover object-[50%_30%] transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/10 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-soft backdrop-blur">
                    {t.label}
                  </span>
                </div>
                <div className="p-7 pt-2">
                  <p className="font-display text-5xl font-extrabold tracking-tight text-ink">
                    {brl(r.hour)}
                    <span className="ml-1 text-lg font-semibold text-slate-500">/hora</span>
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    12 horas = <strong className="text-ink">{brl(r.hour * 12)}</strong>
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {t.examples.map((e) => (
                      <li key={e} className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">
                        {e}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 text-sm">
                    <div className="col-span-2">
                      <p className="text-slate-500">Referência da plataforma</p>
                      <p className="font-semibold text-emerald-700">Valores por hora validada; confirme a tarefa disponível no app.</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {videos.map((v) => (
            <a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-4 p-3 pr-5 transition hover:border-slate-300"
            >
              <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-2xl">
                <img
                  src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-sand">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink">
                    ▶
                  </span>
                </span>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Tutorial HUB.xyz</p>
                <p className="mt-1 font-display font-semibold text-ink group-hover:text-brand-deep">{v.title}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
