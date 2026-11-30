import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { perguntasDoInventario } from "./perguntas-inventario.mjs";
import { RECOMENDACOES, recomendacaoDe } from "./recomendacoes.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");

test("cada recomendação aponta para entradas que existem no repositório", () => {
  for (const r of RECOMENDACOES)
    for (const fonte of r.fonte.split(",").map((f) => f.trim()))
      assert.ok(existsSync(join(RAIZ, fonte)), `${r.fornecedor}: a fonte ${fonte} não existe`);
});

test("a recomendação é a do modelo quando há, a da ferramenta quando não, e nada quando a base não diz", () => {
  assert.match(recomendacaoDe({ fornecedor: "claude", modelo: "fable" }).texto, /mais exigente/);
  assert.match(recomendacaoDe({ fornecedor: "claude", modelo: "claude-sonnet-5-5" }).texto, /código/);
  assert.match(recomendacaoDe({ fornecedor: "gemini", modelo: null }).texto, /imagens/);
  assert.match(recomendacaoDe({ fornecedor: "gemini", modelo: "flash" }).texto, /imagens/);
  assert.equal(recomendacaoDe({ fornecedor: "claude", modelo: "outro" }), null);
  assert.equal(recomendacaoDe({ fornecedor: "copilot", modelo: "x" }), null);
});

const modelo = (o = {}) => ({
  fornecedor: "claude",
  conta: "principal",
  ligacao: "Principal",
  acesso: "subscricao",
  modelo: "opus",
  estado: "disponivel",
  capacidades: ["manual", "delegar", "planeador", "executor", "verificador"],
  ...o,
});

test("a confirmação diz para que serve cada modelo e pergunta pelo Vibe e pelo Gemini quando estão configurados", () => {
  const inventario = {
    versao: 1,
    origem: "ligacoes",
    portal: { estado: "ligado", nome: "PC" },
    modelos: [
      modelo({ modelo: "opus" }),
      modelo({ modelo: "sonnet" }),
      modelo({ fornecedor: "gemini", ligacao: "Gemini CLI", modelo: null }),
      modelo({ fornecedor: "vibe", ligacao: "Mistral Vibe", modelo: null }),
    ],
  };
  const r = perguntasDoInventario(inventario, { permitidos: ["claude", "gemini", "vibe"] });
  const mensagem = r.perguntas[0].mensagem;
  assert.match(mensagem, /opus: melhor para planear/);
  assert.match(mensagem, /sonnet: melhor para construir código/);
  assert.match(mensagem, /Gemini CLI \(subscrição\): o modelo da ferramenta, disponível\.\n {2}- Melhor para gerar e editar imagens/);
  assert.match(mensagem, /Tens também Gemini e Mistral Vibe configurados neste PC\. Queres usá-los neste trabalho\?/);
  const papeis = r.perguntas.find((p) => p.id === "papeis_modelos").modelos;
  const gemini = papeis.find((m) => m.id.includes("gemini"));
  assert.deepEqual(gemini.sugeridos, ["executor"]);
  assert.match(gemini.recomendacao, /imagens/);
  // Sem o Vibe e o Gemini disponíveis, não se pergunta por eles.
  const so = perguntasDoInventario({ ...inventario, modelos: inventario.modelos.slice(0, 2) }, { permitidos: ["claude"] });
  assert.doesNotMatch(so.perguntas[0].mensagem, /Tens também/);
});
