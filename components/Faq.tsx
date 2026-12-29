const faqs = [
  {
    q: "O que exatamente eu vou gravar?",
    a: "Tarefas do dia a dia, do seu ponto de vista: lavar louça, dobrar roupa, cozinhar, organizar ou, nas tarefas comerciais, atividades do seu trabalho como elétrica, costura ou paisagismo. O app da HUB.xyz mostra quais tarefas estão disponíveis.",
  },
  {
    q: "Preciso mostrar meu rosto?",
    a: "Não. A gravação é em primeira pessoa (POV), com o celular preso na testa. Só aparecem suas mãos e os objetos.",
  },
  {
    q: "Qual a diferença entre tarefa residencial e comercial?",
    a: "Em 29/12/2026, na tabela por setor (app Minute), a HUB listava taxas-base de R$ 20 a R$ 42,50 por hora aprovada para gravar no trabalho, conforme o setor, e de R$ 7,50 a R$ 12,50 para tarefas de casa. A Temporada 2, no app Hub Capture, tem valores próprios. Valores e bônus podem mudar; confira as condições atuais na HUB antes de gravar.",
  },
  {
    q: "Preciso de equipamento caro?",
    a: "Não. Um celular com câmera boa (1080p ou mais) e um suporte de cabeça que custa entre R$ 25 e R$ 45.",
  },
  {
    q: "E se meu vídeo for rejeitado?",
    a: "Geralmente é por iluminação ruim ou mãos fora do quadro. Siga as orientações do app e grave de novo. Na comunidade ParaIA a gente ajuda a entender cada rejeição.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="eyebrow">Dúvidas</span>
          <h2 className="h2">Perguntas frequentes</h2>
          <p className="lead">Não achou sua resposta? Pergunte direto na comunidade.</p>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f, i) => (
            <details key={f.q} className="group py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition group-open:rotate-45 group-open:text-brand-deep">
                  +
                </span>
              </summary>
              <p className="mt-3 pr-12 leading-relaxed text-slate-500">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
