// Banco de perguntas — RH / comportamental para devs.
// Pra add pergunta nova: copia um bloco, ajusta campos, salva.
const PERGUNTAS = [
  {
    id: 1,
    categoria: "Motivação",
    pergunta: "O que te motiva no dia a dia de trabalho?",
    resposta: "Gosto de resolver problema real e ver impacto do meu código no usuário. Trabalhar em time onde aprendo algo novo toda semana também motiva bastante.",
    template: "[O que te energiza tecnicamente] + [tipo de impacto que busca] + [ambiente/time ideal]."
  },
  {
    id: 2,
    categoria: "Orgulho profissional",
    pergunta: "Conte sobre um projeto do qual você tem muito orgulho e por quê.",
    resposta: "Projeto X: liderei migração de sistema legado, reduzi tempo de deploy de 2h pra 10min. Orgulho vem do impacto mensurável e de ter convencido o time a adotar a mudança.",
    template: "[Contexto do projeto] + [seu papel/ação] + [resultado mensurável] + [por que importou pra você]."
  },
  {
    id: 3,
    categoria: "Adaptação",
    pergunta: "Como você lida com mudança de prioridade no meio de uma sprint ou tarefa?",
    resposta: "Primeiro entendo o motivo da mudança com quem pediu. Depois avalio o que já foi feito, o que pode esperar, e realinho com o time antes de trocar de tarefa.",
    template: "[Como reage inicialmente] + [como avalia impacto/reprioriza] + [como comunica ao time]."
  },
  {
    id: 4,
    categoria: "Aprendizado",
    pergunta: "Já teve que aprender uma tecnologia nova rapidamente por necessidade do projeto? Como foi?",
    resposta: "Sim, precisei aprender GraphQL em uma semana pra integração urgente. Fiz curso rápido, li docs oficiais, e implementei em par com colega mais experiente.",
    template: "[Situação/prazo] + [tecnologia] + [método de aprendizado] + [resultado]."
  },
  {
    id: 5,
    categoria: "Relacionamento com liderança",
    pergunta: "Como é sua relação com o seu gestor/liderança atual?",
    resposta: "Relação boa, baseada em confiança e comunicação direta. Tenho 1:1 semanal, dou feedback aberto e recebo autonomia pras minhas entregas.",
    template: "[Tipo de relação] + [frequência/formato de contato] + [o que funciona bem]. Cuidado pra não falar mal de gestor atual."
  },
  {
    id: 6,
    categoria: "Cultura",
    pergunta: "O que você espera encontrar em termos de cultura na próxima empresa?",
    resposta: "Busco cultura de feedback direto, autonomia técnica e times que valorizam qualidade de código, não só velocidade de entrega.",
    template: "[2-3 valores de cultura que importam] + [por que fazem diferença pro seu trabalho]."
  },
  {
    id: 7,
    categoria: "Home office",
    pergunta: "Você trabalha bem sozinha em home office? O que te ajuda a manter o foco e produtividade?",
    resposta: "Sim. Uso rotina fixa, bloqueio de agenda pra foco profundo, e checkpoints com time pra não isolar demais.",
    template: "[Confirma adaptação] + [técnicas/rotina concreta] + [como evita isolamento]."
  },
  {
    id: 8,
    categoria: "Feedback difícil",
    pergunta: "Já teve que dar um feedback difícil pra alguém do time? Como conduziu?",
    resposta: "Sim, feedback sobre qualidade de PRs de um colega. Conversei em particular, foquei em fato e comportamento, não em julgamento pessoal, e propus plano juntos.",
    template: "[Situação] + [como preparou a conversa] + [como comunicou (fato, não julgamento)] + [resultado/acompanhamento]."
  },
  {
    id: 9,
    categoria: "Decisão difícil",
    pergunta: "Qual foi a decisão mais difícil que você tomou profissionalmente?",
    resposta: "Decidir sair de projeto estável pra assumir risco em iniciativa nova. Pesei crescimento a longo prazo contra conforto imediato, e escolhi crescimento.",
    template: "[Contexto da decisão] + [trade-off enfrentado] + [critério usado pra decidir] + [resultado/aprendizado]."
  },
  {
    id: 10,
    categoria: "Estudo contínuo",
    pergunta: "Como você concilia estudo/atualização técnica com a rotina de trabalho?",
    resposta: "Reservo 3-4h por semana fora do horário de pico, sigo newsletters técnicas e aplico o que aprendo em side project pequeno.",
    template: "[Tempo/rotina dedicada] + [fontes de estudo] + [como aplica na prática]."
  }
];
