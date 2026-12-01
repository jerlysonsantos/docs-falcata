---
sidebar_position: 2
title: Primeiros passos
description: Compartilhe um arquivo entre dois nós na mesma máquina.
---

# Primeiros passos

Neste roteiro, um nó semeia um arquivo e outro o baixa pelo hash. Os dois rodam
na mesma máquina, com pastas de dados diferentes. Se ainda não tem o binário,
veja a [Instalação](./instalacao.mdx).

O daemon lê **uma mensagem JSON por linha** na entrada padrão e responde na
saída padrão. Para um teste, basta digitar as mensagens no terminal.

## 1. Inicie o primeiro nó

```bash title="Terminal 1"
echo "Ola, Falcata!" > ola.txt
./target/release/falcata-daemon --data-dir ./no-a --lan-only
```

A primeira linha emitida é o `hello`. Guarde o valor de `ticket`:

```json title="Saída do nó A" {6}
{
  "jsonrpc": "2.0",
  "method": "hello",
  "params": {
    "protocol_version": "1.1.0",
    "ticket": "<ticket-do-no-a>"
  }
}
```

A saída real ocupa uma única linha e traz outros campos, omitidos aqui.

## 2. Importe o arquivo

Ainda no terminal 1, digite:

```json title="Entrada do nó A"
{"jsonrpc":"2.0","id":1,"method":"import","params":{"path":"ola.txt"}}
```

A resposta traz o hash, que identifica o conteúdo:

```json title="Saída do nó A"
{"jsonrpc":"2.0","id":1,"result":{"hash":"a9456f8e3e1f02b3b59a7139aebe74245a6940654484e0f7a28ad766ac8ef61e"}}
```

:::note
O mesmo conteúdo sempre gera o mesmo hash, em qualquer máquina.
:::

## 3. Baixe em outro nó

Em outro terminal, inicie o segundo nó com o ticket do primeiro:

```bash title="Terminal 2"
./target/release/falcata-daemon --data-dir ./no-b --lan-only --ticket <ticket-do-no-a>
```

Depois do `hello`, peça o arquivo pelo hash:

```json title="Entrada do nó B"
{"jsonrpc":"2.0","id":1,"method":"fetch","params":{"hash":"a9456f8e3e1f02b3b59a7139aebe74245a6940654484e0f7a28ad766ac8ef61e","out":"copia.txt"}}
```

Quando a resposta `{"jsonrpc":"2.0","id":1,"result":{}}` aparecer, `copia.txt`
estará pronto, e o nó B também passará a servir o arquivo.

:::tip[Na mesma rede local]
Sem `--ticket`, os nós se procuram por mDNS. O ticket torna o teste mais
previsível em redes que bloqueiam multicast.
:::

## 4. Encerre os nós

```json title="Entrada dos dois nós"
{"jsonrpc":"2.0","id":2,"method":"shutdown"}
```

Veja as demais operações em [Métodos do protocolo](./metodos.md).
