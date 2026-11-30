// Para que serve melhor cada modelo, nas perguntas do inventário (o Cláudio, 2026-11-30: «quero que nas perguntas tenhas
// recomendações dos modelos segundo o que eles são melhores»). Cada recomendação diz a entrada da base que a sustenta
// e o que não está lá não entra aqui: quando a entrada muda, muda-se a linha. Os papéis sugeridos são um ponto de
// partida para a pessoa confirmar, nunca uma escolha feita por ela.

export const RECOMENDACOES = [
  {
    fornecedor: "claude",
    modelos: ["fable"],
    texto: "planear e rever o trabalho mais exigente, com raciocínio longo",
    papeis: ["planeador", "verificador"],
    fonte: "knowledge/ia/escolher-o-modelo-claude.md",
  },
  {
    fornecedor: "claude",
    modelos: ["opus"],
    texto: "planear, desenhar e rever com risco; o recomendado para a maioria do trabalho",
    papeis: ["planeador", "verificador"],
    fonte: "knowledge/ia/escolher-o-modelo-claude.md",
  },
  {
    fornecedor: "claude",
    modelos: ["sonnet"],
    texto: "construir código, integrações e testes no dia a dia",
    papeis: ["executor"],
    fonte: "skills/orchestrate-sessions/modelo-e-effort.md",
  },
  {
    fornecedor: "claude",
    modelos: ["haiku"],
    texto: "ler, resumir e extrair, barato e rápido",
    papeis: ["verificador"],
    fonte: "skills/orchestrate-sessions/modelo-e-effort.md",
  },
  {
    fornecedor: "codex",
    texto: "executar código e dar uma segunda opinião de outro fornecedor; no Windows, só de leitura não lê ficheiros",
    papeis: ["executor", "verificador"],
    fonte: "knowledge/ia/agentes/agentes-de-codigo-sem-interface.md",
  },
  {
    fornecedor: "vibe",
    texto: "código e tarefas de produtividade com o Mistral Large 4; o fornecedor europeu quando os dados o pedem",
    papeis: ["executor"],
    fonte: "knowledge/ia/agentes/agentes-de-codigo-sem-interface.md, knowledge/ia/fornecedores/mistral-api.md",
  },
  {
    fornecedor: "gemini",
    texto:
      "gerar e editar imagens (os modelos Nano Banana, pela extensão nanobanana com uma chave da Gemini API) e ler PDFs, imagens e esboços; vídeo curto (3 a 15 s) só pela Gemini API, com o Gemini Omni Flash",
    papeis: ["executor"],
    fonte: "knowledge/ia/fornecedores/gemini-api.md, knowledge/ia/agentes/agentes-de-codigo-sem-interface.md",
  },
  {
    fornecedor: "antigravity",
    texto: "trabalhar com os modelos Gemini 4 numa conta pessoal da Google (Free, Pro ou Ultra), só com o login dele",
    papeis: ["executor"],
    fonte: "knowledge/ia/agentes/agentes-de-codigo-sem-interface.md",
  },
  {
    fornecedor: "ollama",
    texto: "rever e resumir sem o código sair do PC e sem custos; lento num PC sem GPU",
    papeis: ["verificador"],
    fonte: "knowledge/ia/agentes/modelos-abertos-em-agentes-de-codigo.md",
  },
];

/** A recomendação de um modelo: a do modelo, se houver, ou a da ferramenta; null se a base não diz nada. */
export function recomendacaoDe({ fornecedor, modelo }) {
  const daFerramenta = RECOMENDACOES.filter((r) => r.fornecedor === fornecedor);
  const nome = String(modelo ?? "").toLowerCase();
  return (
    daFerramenta.find((r) => r.modelos?.some((m) => nome === m || nome.startsWith(`${m}-`) || nome.startsWith(`claude-${m}`))) ??
    daFerramenta.find((r) => !r.modelos) ??
    null
  );
}
