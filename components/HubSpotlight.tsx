import { HUB_URL } from "@/lib/site";

const videos = [
  { id: "cjQNlW67_os", title: "Como gravar e evitar rejeições" },
  { id: "rdjhmFXLUGM", title: "Pagamentos e saques na HUB" },
];

const prizes = [
  ["1º", "R$ 25.000"],
  ["2º", "R$ 12.500"],
  ["3º", "R$ 7.500"],
  ["4º a 10º", "R$ 2.500"],
  ["11º a 50º", "R$ 500"],
  ["51º a 100º", "R$ 250"],
  ["101º a 500º", "R$ 75"],
  ["501º a 1.000º", "R$ 50"],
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
              Atualização verificada em 29/12/2026. A HUB abriu uma competição de R$ 150.000 e a Temporada 2. O Hub Work segue com 15 tarefas em 14 setores. A página pública
              mantém a remuneração base por setor e mostra os bônus em separado.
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
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">Atualizado em 29/12/2026</span>
              </div>
              <div className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 p-4 sm:p-5">
                <p className="text-sm font-medium text-slate-600">Maior taxa base da tabela por setor (app Minute)</p>
                <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-emerald-800 sm:text-4xl">Até R$ 42,50/h</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">Base de Agricultura e paisagismo por hora aprovada. A base citada no FAQ é R$ 20/h.</p>
              </div>
              <div className="mt-5">
                <div className="flex items-end justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-ink">Taxas públicas por setor</h3>
                  <span className="text-xs text-slate-500">R$ por hora aprovada</span>
                </div>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed"><strong className="block text-base text-ink">R$ 42,50</strong>Agricultura e paisagismo</li>
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed"><strong className="block text-base text-ink">R$ 32,50</strong>Automotivo, armazém e distribuição</li>
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed"><strong className="block text-base text-ink">R$ 27,50</strong>Eventos, construção, restaurantes, manufatura e limpeza comercial</li>
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed"><strong className="block text-base text-ink">R$ 25</strong>Fabricação de alimentos, varejo, supermercados e hotéis</li>
                  <li className="rounded-xl border border-slate-200 p-3 text-xs leading-relaxed sm:col-span-2"><strong className="block text-base text-ink">R$ 20</strong>Marcenaria, hidráulica, climatização, elétrica, salões e spas</li>
                </ul>
                <p className="mt-3 text-xs leading-relaxed text-slate-600"><strong>Tarefas de casa:</strong> R$ 7,50 a R$ 12,50 por hora aprovada, com 72 tarefas em 12 setores.</p>
              </div>
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-slate-700">
                <p><strong>Blitz:</strong> bônus temporário sobre a taxa base. Nenhuma Blitz ativa foi vista em 29/12/2026; confira na página de bônus.</p>
                <p className="mt-2"><strong>Daily Boost:</strong> bônus na primeira hora, em dias de Daily Boost. As páginas da HUB mostram valores diferentes (R$ 5 e R$ 20); confira antes de gravar.</p>
                <p className="mt-2">Prazo da campanha não informado. Valores e bônus podem mudar.</p>
              </div>
              <p className="mt-3 text-xs text-slate-500">Fontes verificadas em 29/12/2026: <a className="underline" href="https://app.hub.xyz/" target="_blank" rel="noopener noreferrer">tarefas e taxas</a> · <a className="underline" href="https://app.hub.xyz/bonus" target="_blank" rel="noopener noreferrer">bônus</a>.</p>
              <a href={HUB_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full sm:w-auto">
                Criar conta com meu link indicado
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7-7 7M21 12H3" /></svg>
              </a>
            </article>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <article className="rounded-3xl border border-amber-200 bg-white p-5 shadow-soft sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800">Novo · Supercompetição da HUB</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink">R$ 150.000 para as 1.000 pessoas com mais figurinhas</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Cada tarefa diferente no Hub Capture ou no Minute vale uma figurinha, a partir de 2 minutos aprovados.
              Gravações da mesma tarefa se somam, e as feitas desde 28/12/2026 já contam.
            </p>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="text-xs text-slate-500"><th scope="col" className="pb-2 font-medium">Posição</th><th scope="col" className="pb-2 text-right font-medium">Prêmio por pessoa</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-200 border-y border-slate-200">
                {prizes.map(([position, prize]) => (
                  <tr key={position}><td className="py-1.5 text-slate-700">{position}</td><td className="py-1.5 text-right font-semibold text-ink">{prize}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-slate-700"><strong>Grave até 10/01/2027, às 20:59</strong> (Brasília). A gravação precisa ser aprovada antes do ranking final, em 13/01/2027, às 21:00.</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">Empate: vence quem tem mais tempo aprovado; depois, quem chegou primeiro ao total. É preciso ter conta, e criar é grátis. O prêmio depende da posição e não é garantido.</p>
            <p className="mt-3 text-xs text-slate-500">Verificado em 29/12/2026: <a className="underline" href="https://app.hub.xyz/competition" target="_blank" rel="noopener noreferrer">regras oficiais</a>.</p>
          </article>
          <article className="flex flex-col rounded-3xl border border-emerald-200 bg-white p-5 shadow-soft sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Novo · Temporada 2 no app Hub Capture</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink">Tarefas novas, com horas limitadas</h3>
            <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200 text-sm">
              <li className="flex justify-between gap-3 py-3"><span className="text-slate-700">Em casa</span><strong className="text-right text-ink">R$ 12,50 a R$ 18,75/h</strong></li>
              <li className="flex justify-between gap-3 py-3"><span className="text-slate-700">No trabalho</span><strong className="text-right text-ink">R$ 21,25 a R$ 30/h</strong></li>
              <li className="flex justify-between gap-3 py-3"><span className="text-slate-700">Narração</span><strong className="text-right text-ink">R$ 25 a R$ 50/h</strong></li>
            </ul>
            <p className="mt-3 text-xs text-slate-600">Valores por hora aprovada, só para o Hub Capture. A tabela por setor acima é a das tarefas gravadas no Minute.</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-700"><strong>Indicação na Temporada 2:</strong> R$ 5 por hora que seus amigos gravam e R$ 2,50 por hora que os amigos deles gravam.</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">Data de término não informada.</p>
            <p className="mt-3 text-xs text-slate-500">Verificado em 29/12/2026: <a className="underline" href="https://app.hub.xyz/" target="_blank" rel="noopener noreferrer">página da HUB</a> · <a className="underline" href="https://app.hub.xyz/open" target="_blank" rel="noopener noreferrer">abrir o Hub Capture</a>.</p>
            <a href={HUB_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full sm:w-auto sm:self-start lg:mt-auto">Criar conta com meu link indicado</a>
          </article>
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
