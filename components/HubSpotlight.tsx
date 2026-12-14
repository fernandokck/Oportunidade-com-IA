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

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Campanha Hub Work</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              O destaque da página inicial anuncia <strong>até R$ 75/h por gravações aprovadas</strong>. Isso é um teto
              anunciado, não uma taxa geral nem uma faixa confirmada no painel privado /train. A tabela pública lista
              <strong> R$ 30 a R$ 67,50/h por setor</strong>, e o FAQ geral menciona R$ 35/h aprovada. Bônus diário de
              até R$ 50 ao atingir 6h. Prazo não informado publicamente.
            </p>
            <ul className="mt-3 space-y-1 text-xs leading-relaxed text-slate-600">
              <li><strong>R$ 67,50/h:</strong> eventos e espaços</li>
              <li><strong>R$ 50/h:</strong> hidráulica, climatização e elétrica</li>
              <li><strong>R$ 40/h:</strong> construção, serviços automotivos, marcenaria, alimentos, varejo, armazém e agricultura</li>
              <li><strong>R$ 35/h:</strong> manufatura e restaurantes</li>
              <li><strong>R$ 30/h:</strong> limpeza, hotéis e salões</li>
            </ul>
            <p className="mt-3 text-xs text-slate-500">Verifique a tarefa e as condições atuais na HUB; taxas específicas podem variar. O painel privado /train não exibe uma taxa horária geral.</p>
          </article>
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
