# Atualizações: n8n

Novidades com confiança alta ou média (as de média levam «Confiança: media»), organizadas por categoria e da mais recente para a mais antiga. Não alteram o texto das entradas. Cada linha tem o seu registo no [CHANGELOG](../CHANGELOG.md).

## Model Context Protocol (MCP)

- **2026-12-02** em [IA, agentes e MCP no n8n](ia-agentes-e-mcp.md): O n8n suporta, em preview, «Skills over MCP» (extensão SEP-2640, ainda em Beta na especificação MCP): o servidor MCP do n8n entrega skills aos clientes compatíveis. Disponível a partir do n8n 2.45.0 na Cloud Starter e Pro e em self-hosted Community, Registered Community e Business, não em Enterprise. O n8n desaconselha usá-lo em produção para já. Fonte: [Blog do n8n (feed RSS oficial)](https://blog.n8n.io/skills-over-mcp-support-in-n8n/). Confiança: alta. Adicionado a 2026-12-04.

## n8n

- **data não indicada** em [Segurança de uma instância n8n](seguranca.md): Por defeito, o n8n bloqueia os nós Execute Command e Local File Trigger. Ao definir NODES_EXCLUDE, o valor substitui essa lista por defeito em vez de lhe acrescentar: para manter os dois bloqueados e bloquear mais nós, é preciso listá-los todos. Fonte: [Bloquear nós](https://docs.n8n.io/deploy/host-n8n/configure-n8n/security/block-specific-nodes). Confiança: media. Adicionado a 2026-12-04.
- **2026-12-07** em [Alojar, escalar e atualizar o n8n](alojar-e-atualizar.md): As versões 3.5.4, 3.4.5 e 2.50.8 do n8n, todas de 2026-12-07, passam a ativar por omissão a aquisição preguiçosa de isolates, a avaliação nativa de expressões e a cache de compilação. Trazem também a exportação em CSV dos workflows e proprietários afetados por uma regra de migração, e correções. Fonte: [n8n (releases)](https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.4). Confiança: alta. Adicionado a 2026-12-08.
- **2026-12-07** em [Alojar, escalar e atualizar o n8n](alojar-e-atualizar.md): As versões n8n 3.5.4, 3.4.5 e 2.50.8 ligam por defeito a aquisição preguiçosa de isolates, a avaliação nativa de expressões e a cache de compilação. Trazem ainda a exportação, em CSV, dos workflows e donos afetados por uma regra de migração. Fonte: [n8n: versões](https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.4). Confiança: alta. Adicionado a 2026-12-08.
- **2026-12-01** em [Alojar, escalar e atualizar o n8n](alojar-e-atualizar.md): Em queue mode, N8N_DEFAULT_BINARY_DATA_MODE tem por omissão o valor database, que funciona. Para respostas grandes, a página indica configurá-lo para s3 ou azure, porque o armazenamento tem de ser legível por todas as instâncias. Fonte: [Queue mode](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode). Confiança: media. Adicionado a 2026-12-04.
