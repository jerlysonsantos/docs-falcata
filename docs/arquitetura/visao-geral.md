---
sidebar_position: 1
title: Visão geral
description: Componentes do Falcata e o fluxo de descoberta e download.
---

# Visão geral da arquitetura

O Falcata separa a lógica de rede, em uma biblioteca, do processo que as
aplicações controlam. Assim, aplicações em linguagens diferentes usam o mesmo
motor.

```mermaid
flowchart LR
  A[Aplicação] -->|JSON-RPC por stdio| D[falcata-daemon]
  D --> E[Engine<br/>falcata-core]
  E --> S[Scheduler<br/>fila de downloads]
  E --> G[Gossip<br/>quem tem o hash?]
  E --> B[(Blob store)]
  E --> R[(State store)]
  G <--> P[Outros nós]
  B <-->|QUIC| P
```

## Componentes

| Componente | Responsabilidade |
|---|---|
| `falcata-core` | Biblioteca com a rede, o armazenamento e a fila |
| `falcata-daemon` | Processo que expõe a biblioteca por JSON-RPC |
| `falcata-cli` | Ferramenta de depuração, recusada em builds de release |
| `falcata-client` | Cliente para Node.js e Electron |
| `falcata-android` | Biblioteca para aplicativos Kotlin e Java |
| `falcata-react-native` | Módulo Expo que usa a biblioteca Android |

## Como um arquivo é encontrado

```mermaid
sequenceDiagram
  participant B as Nó B
  participant L as Rede local (gossip)
  participant D as DHT Mainline
  participant A as Nó A
  B->>L: Query(hash)
  alt alguém responde
    A-->>B: Have(hash, A)
  else ninguém responde e a DHT está habilitada
    B->>D: quem semeia este hash?
    D-->>B: identificadores dos nós
    B->>L: conecta aos nós e pergunta de novo
    A-->>B: Have(hash, A)
  end
  B->>A: baixa por QUIC
  A-->>B: pedaços verificados com BLAKE3
```

O diagrama representa o método `fetch`. Downloads enfileirados com `add` usam
gossip e novas tentativas, sem esse segundo passo pela DHT. A pergunta é
repetida a cada 700 ms até o tempo limite, porque a primeira pode se perder
enquanto a malha de gossip se forma.

## Decisões de projeto

- **Daemon em vez de biblioteca embutida:** uma falha no motor não derruba a
  aplicação, e qualquer linguagem que inicie processos pode usá-lo.
- **Gossip para descobrir, QUIC para transferir:** perguntas são pequenas e vão
  para todos; o arquivo passa só entre os nós envolvidos.
- **Novas tentativas:** por padrão são 5 tentativas, com espera inicial de
  500 ms que dobra a cada falha, até o teto de 30 s.

```rust title="crates/falcata-core/src/scheduler.rs" {2}
let factor = 1u128 << attempt.min(6);
let millis = self.base_delay.as_millis().saturating_mul(factor);
Duration::from_millis(millis.min(self.max_delay.as_millis()) as u64)
```

:::warning[Limite de segurança]
As mensagens de gossip não são assinadas. Um nó malicioso pode afirmar que tem
um arquivo e causar uma tentativa inútil, mas não consegue entregar conteúdo
trocado, pois o hash não conferiria.
:::

Veja o que cada nó guarda em disco no [Modelo de dados](./modelo-de-dados.md).
