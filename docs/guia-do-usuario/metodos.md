---
sidebar_position: 3
title: Métodos do protocolo
description: Referência resumida dos métodos JSON-RPC, eventos e erros do daemon.
---

# Métodos do protocolo

O daemon fala **JSON-RPC 2.0** por entrada e saída padrão, com uma mensagem por
linha. Os logs saem apenas no stderr.

## Métodos

Parâmetros com `?` são opcionais.

| Método | Parâmetros | O que faz |
|---|---|---|
| `import` | `path` | Importa um arquivo e passa a servi-lo |
| `seed` | `path` | Importa e também anuncia na DHT, exceto com `--lan-only` |
| `export` | `hash`, `path` | Copia um conteúdo já baixado para um arquivo |
| `fetch` | `hash`, `out`, `discovery_timeout_secs?`, `keep_seeding?` | Baixa e só responde ao terminar |
| `add` | `hash`, `out?`, `pin?`, `priority?` | Coloca na fila e responde na hora |
| `prioritize` | `hash` | Move um item para o topo da fila |
| `list` | nenhum | Lista os itens gerenciados |
| `pin`, `unpin` | `hash` | Liga ou desliga a retomada do item ao reiniciar |
| `remove` | `hash`, `delete_data?` | Deixa de gerenciar o item |
| `stats` | nenhum | Totais, pares conectados e espaço usado |
| `diagnostics` | nenhum | Versão, identidade e últimos erros |
| `configure` | `max_down_bytes_per_sec?`, `max_concurrent_downloads?`, `paused?` | Ajusta o daemon em execução |
| `shutdown` | nenhum | Encerra o processo |

:::tip[`fetch` ou `add`?]
Use `fetch` para baixar um arquivo e esperar por ele. Use `add` para vários
downloads, acompanhando o andamento pelos eventos.
:::

## Eventos

Eventos chegam sem `id`, com o método `event`. O campo `type` indica o tipo:

| Tipo | Quando ocorre |
|---|---|
| `Progress` | Bytes de um download chegaram |
| `StateChanged` | O item mudou de [estado](../arquitetura/modelo-de-dados.md#estados-de-um-item) |
| `Peer` | Um par foi tentado ou falhou |
| `Completed` | O download terminou |
| `Error` | O download falhou |

## Erros

| Código | Significado |
|---|---|
| `-32700` | A linha não é uma requisição válida |
| `-32601` | Método desconhecido |
| `-32602` | Parâmetros inválidos, como um hash malformado |
| `-32000` | A operação falhou; veja `message` |

## Compatibilidade

Antes de enviar requisições, o cliente deve ler o `hello` e comparar a versão
principal do protocolo:

```js title="cliente.js" {2}
const [major] = hello.params.protocol_version.split('.');
if (major !== '1') throw new Error('Protocolo incompatível');
```
