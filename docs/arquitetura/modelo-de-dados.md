---
sidebar_position: 2
title: Modelo de dados
description: Arquivos mantidos por um nó, estrutura dos itens e seus estados.
---

# Modelo de dados

Cada nó mantém seus dados em uma pasta própria, definida por `--data-dir`:

| Caminho | Conteúdo |
|---|---|
| `identity.key` | Chave privada do nó, com 32 bytes |
| `state.redb` | Banco redb com os itens gerenciados |
| `blobs/` | Conteúdo dos arquivos, endereçado por hash |

:::danger[Proteja a identidade]
Quem copiar `identity.key` consegue se passar pelo nó. No Linux e no macOS, o
arquivo é criado com leitura permitida apenas ao dono.
:::

## Item

Cada registro de `state.redb` é um item, com o hash como chave:

| Campo | Tipo | Descrição |
|---|---|---|
| `cid` | texto | Hash BLAKE3 em hexadecimal (64 caracteres) |
| `pin` | booleano | Se deve continuar sendo servido após reiniciar |
| `state` | enumeração | Estado atual |
| `bytes_total` | inteiro | Tamanho total registrado |
| `bytes_done` | inteiro | Bytes concluídos registrados |
| `added_at` | inteiro | Data de inclusão, em segundos Unix |
| `out_path` | texto ou nulo | Destino da exportação |
| `last_error` | texto ou nulo | Última falha |
| `last_accessed_at` | inteiro | Último acesso, em milissegundos Unix |

## Estados de um item

```mermaid
stateDiagram-v2
  [*] --> Queued
  Queued --> Discovering
  Discovering --> Downloading
  Downloading --> Seeding: concluído
  Downloading --> Queued: nova tentativa
  Downloading --> Error: tentativas esgotadas
  Queued --> Paused: pausar
  Paused --> Queued: retomar
```

`Discovering` aparece apenas nos eventos e não é gravado. Um arquivo local
importado já entra como `Seeding`.

:::note[Limite de disco]
A biblioteca aceita uma cota de armazenamento. Ao ultrapassá-la, remove primeiro
os itens não fixados acessados há mais tempo. Itens com `pin` nunca são
removidos, mesmo que o uso continue acima da cota.
:::

## Ticket de rede

Um ticket contém o tópico de gossip e os endereços de nós já presentes,
serializados e codificados em Base32. Ele permite **entrar em uma rede**; não
identifica um arquivo. O tópico de gossip usado aparece na
[Visão geral da arquitetura](./visao-geral.md).
