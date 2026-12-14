import { HUB_URL } from "@/lib/site";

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
              Atualização verificada em 14/12/2026. O Hub Work lista 15 tarefas em 14 setores. A página pública
              informa remuneração por tarefa aprovada, com taxas específicas que variam por setor.
            </p>
          </div>
          <a href={HUB_URL} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
            Criar minha conta na HUB
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7-7 7M21 12H3" />
            </svg>
          </a>
        </div>

        <div className="mt-7 overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-soft">
          <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
            <div className="relative min-h-64 overflow-hidden bg-slate-900 lg:min-h-full">
              <img
                src="/hub-pov-gravacao.png"
                alt="Mulher e homem usando suportes de cabeça com celulares para gravar tarefas domésticas e comerciais"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">HUB WORK · 15 tarefas · 14 setores</span>
                <p className="mt-3 max-w-sm font-display text-2xl font-bold leading-tight">Gravações aprovadas, com valores por atividade.</p>
                <p className="mt-1 text-xs text-white/80">Imagem ilustrativa, não representa uma campanha específica.</p>
              </div>
            </div>
            <article className="p-5 sm:p-7 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Campanha Hub Work</p>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">Atualizado em 14/12/2026</span>
              </div>
              <div className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 p-4 sm:p-5">
                <p className="text-sm font-medium text-slate-600">Destaque da página oficial</p>
                <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-emerald-800 sm:text-4xl">Até R$ 75/h</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">Teto anunciado por gravações aprovadas. Não é taxa geral nem faixa confirmada no painel privado /train.</p>
              </div>
              <div className="mt-5">
                <div className="flex items-end justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-ink">Taxas públicas por setor</h3>
                  <span className="text-xs text-slate-500">R$ por hora aprovada</span>
                </div>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed"><strong className="block text-base text-ink">R$ 67,50</strong>Eventos e espaços</li>
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed"><strong className="block text-base text-ink">R$ 50</strong>Hidráulica, climatização e elétrica</li>
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed"><strong className="block text-base text-ink">R$ 40</strong>Construção, automotivo, marcenaria, alimentos, varejo, armazém e agricultura</li>
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed"><strong className="block text-base text-ink">R$ 35</strong>Manufatura e restaurantes</li>
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed sm:col-span-2"><strong className="block text-base text-ink">R$ 30</strong>Limpeza, hotéis e salões</li>
                </ul>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">O FAQ geral também cita R$ 35/h aprovada. Há bônus diário de até R$ 50 ao atingir 6h. Verifique a tarefa e as condições atuais na HUB; taxas específicas podem variar. Prazo não informado publicamente.</p>
              <a href={HUB_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full sm:w-auto">
                Criar conta com meu link indicado
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7-7 7M21 12H3" /></svg>
              </a>
            </article>
          </div>
        </div>

        <div className="mt-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">HubEgo-100K · Release #3</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              O Hub anunciou o lançamento em 7/dez. O material foi publicado sob licença CC BY 4.0.
            </p>
            <p className="mt-3 text-xs text-slate-500">Anúncio: 7/12/2026</p>
          </article>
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
