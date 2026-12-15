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
    a: "A tabela pública da HUB lista taxas-base de R$ 30 a R$ 67,50 por hora aprovada, conforme o setor. Em 15/12/2026, a página também mostrava uma Blitz temporária de +10% e Daily Boost de +R$ 5 na primeira hora do dia. No exemplo de Eventos e espaços, os bônus elevam R$ 67,50 para R$ 79,25 enquanto estiverem ativos e a gravação for aprovada. O FAQ geral menciona R$ 35 por hora aprovada. O painel privado /train não informa uma taxa geral; confira valores e condições atuais no app.",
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
