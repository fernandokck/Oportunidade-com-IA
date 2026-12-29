const projects = [
  {
    name: "Claru · Commercial/Workplace Egocentric",
    category: "Gravação em ambiente de trabalho",
    reward: "Até US$ 11 por hora (≈ R$ 61 na consulta)",
    detail: "Projeto com gravação no emprego pelo Minute App. O projeto residencial também aparece ativo, até US$ 9/h + bônus de US$ 10; não é uma novidade.",
    date: "Verificado em 14/12/2026",
    href: "https://app.claru.ai/my-work",
    action: "Ver projetos na Claru",
  },
  {
    name: "KGeN · Tarefas Diárias - Brasil",
    category: "Tarefas de treinamento de IA",
    reward: "US$ 2,70 por hora",
    detail: "Onboarding em três etapas, incluindo validação de aparelho Minute. A campanha informa meta de 5.000.000 horas. Prazo não localizado.",
    date: "Verificado em 14/12/2026",
    href: "https://www.kgen.quest/",
    action: "Ver campanha na KGeN",
  },
  {
    name: "KGeN · atualização da comunidade",
    category: "Notícia",
    reward: "US$ 310 mil+ em ganhos reportados em 7 dias",
    detail: "Resumo de uma publicação de 29/dez da conta oficial. É uma alegação da empresa, não uma taxa nem uma tarefa. A publicação não detalha como os ganhos se distribuem entre tarefas ou participantes.",
    date: "Publicado em 29/12/2026",
    href: "https://x.com/KGeN_IO",
    action: "Ver atualizações oficiais",
  },
];

export default function Opportunities() {
  return (
    <section id="oportunidades" className="section bg-slate-50/70">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">PAINEL DE OPORTUNIDADES</span>
            <h2 className="h2">Outros projetos e notícias</h2>
            <p className="lead">Informações encontradas em páginas e publicações públicas. Confira os requisitos no destino antes de começar.</p>
          </div>
          <span className="mb-1 text-xs text-slate-500">Data da consulta em cada cartão</span>
        </div>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.name} className="card flex flex-col p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-deep">{project.category}</span>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">{project.name}</h3>
              <p className="mt-4 rounded-xl bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900">{project.reward}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{project.detail}</p>
              <p className="mt-4 text-xs text-slate-500">{project.date} · prazo não confirmado quando ausente</p>
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-4 w-full">
                {project.action}<span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Valores são os divulgados pelas plataformas e não garantem aprovação, disponibilidade ou renda. Conversões
          aproximadas dependem do câmbio. O Telegram e o convite do WhatsApp não foram incluídos porque o conteúdo não
          pôde ser verificado publicamente.
        </p>
      </div>
    </section>
  );
}
