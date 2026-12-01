---
sidebar_position: 1
sidebar_label: Visão geral
title: Falcata
description: Visão geral do Falcata, uma biblioteca de compartilhamento de arquivos P2P.
---

# Falcata

O **Falcata** é uma biblioteca de compartilhamento de arquivos ponto a ponto
(P2P) escrita em Rust sobre o [iroh](https://iroh.computer). Os arquivos são
identificados pelo **hash do conteúdo**, e não por quem os tem: um nó pergunta
à rede "quem tem este hash?" e baixa diretamente de quem responder.

Quem baixa um arquivo também pode passar a servi-lo. Quanto mais nós têm um
conteúdo, mais fontes existem para baixá-lo.

![Um nó pergunta pelo hash, outro responde e o arquivo é transferido diretamente](/img/troca-de-arquivo.svg)

## O que o Falcata oferece

- **Integridade:** cada pedaço recebido é conferido contra o hash BLAKE3.
- **Rede local primeiro:** os nós da mesma rede se encontram por mDNS. A DHT
  Mainline só é consultada se ninguém responder na rede local.
- **Download gerenciado:** fila com prioridade, novas tentativas automáticas,
  pausa, limite de velocidade e retomada após reiniciar.

:::info[É uma biblioteca, não um aplicativo]
O que se usa é o `falcata-daemon`: um processo que outra aplicação inicia e
controla. Não há interface gráfica, e o CLI do projeto serve só para depuração.
:::

## Para quem é esta documentação

- **Quem vai usar o daemon:** comece pela [Instalação](./guia-do-usuario/instalacao.mdx)
  e siga para os [Primeiros passos](./guia-do-usuario/primeiros-passos.md).
- **Quem vai integrar uma aplicação:** consulte os
  [Métodos do protocolo](./guia-do-usuario/metodos.md).
- **Quem quer entender o funcionamento:** leia a
  [Visão geral da arquitetura](./arquitetura/visao-geral.md) e o
  [Modelo de dados](./arquitetura/modelo-de-dados.md).
