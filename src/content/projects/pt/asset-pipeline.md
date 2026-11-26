---
title: AssetPipeline
order: 4
status: in-development
statusNote: Ferramenta privada em desenvolvimento ativo para dois projetos de jogo. Algumas etapas já foram testadas em produção; outras são experimentais. Nenhum resultado é mostrado porque pertencem a jogos não lançados.
tagline: Um pipeline orientado a proveniência que gera, processa, valida e entrega assets de jogo para Unreal Engine e Unity — com checagens de licença que bloqueiam o que não pode ser distribuído.
summary: O AssetPipeline transforma um pedido de asset tipado num asset pronto para a engine. Ele gera candidatos com modelos de IA locais ou na nuvem, processa no Blender headless, valida contra orçamentos técnicos e regras de licença e proveniência, segura para revisão humana e exporta para Unreal Engine 5.8 ou Unity 6.3. Cada etapa grava um manifesto com hash — modelos, workflow, seeds, entradas e saídas — para que qualquer asset possa ser rastreado até a forma como foi produzido.
description: AssetPipeline, pipeline privado em Python que gera, processa no Blender, valida e entrega assets de jogo para Unreal Engine e Unity, com controles de proveniência e licença.
role: Único desenvolvedor — arquitetura, implementação e ferramentas.
period: set/2026 – presente
source: Repositório privado.
stack:
  - Python
  - FastAPI
  - Pydantic
  - Blender (bpy)
  - ComfyUI
  - PyTorch / CUDA
  - Unreal Engine 5.8
  - Unity 6.3
  - pytest
metrics:
  - value: ~3.100
    label: funções de teste (última regressão completa — 2.685 aprovados)
  - value: '665'
    label: execuções do pipeline registradas, 629 com sucesso
  - value: 28 / 28
    label: execuções do benchmark local de imagem para 3D, 4 geradores, 0 falhas
  - value: '2'
    label: engines integradas — Unreal e Unity
features:
  - name: Texto para imagem, local
    detail: FLUX.1 [schnell] no ComfyUI. Gera N candidatos com seeds registradas; cada arquivo de modelo é fixado por SHA-256. Uma pessoa escolhe o candidato.
    state: available
  - name: Personagens consistentes a partir de referências
    detail: Geração com até três imagens de referência, validada em execuções reais.
    state: available
  - name: Geração e edição de imagens na nuvem
    detail: Provedor de nuvem opcional, com consulta de preço antes de cada chamada, limite de gasto e bloqueio de requisições duplicadas.
    state: available
  - name: Imagem para 3D, local
    detail: SF3D testado ao vivo numa GPU doméstica de 16 GB; o TRELLIS.2 gera geometria utilizável, mas falha na cor da textura com entradas de cores chapadas; o TripoSR serve só como prova do pipeline.
    state: experimental
  - name: Imagem para 3D, nuvem
    detail: Três geradores comerciais comparados lado a lado. Nenhum está liberado para distribuição ainda.
    state: experimental
  - name: Processamento headless no Blender
    detail: Canonicalização da malha (eixo, pivô, escala), limpeza, UVs automáticas, orçamento de polígonos, cadeias de LOD, colisão, retopologia e baking de texturas, rigs automáticos para vários tipos de corpo, exportação FBX e renders de revisão.
    state: available
  - name: Portões de validação
    detail: Orçamentos de malha e textura, regras de nomenclatura, checagens de licença e proveniência, checagem de referência de identidade, detecção de marcas indesejadas e métricas 3D como arestas não-manifold e sobreposição da silhueta com a imagem de entrada.
    state: available
  - name: Integração com Unreal Engine
    detail: Importação FBX via scripts do editor e um comando engine-validate que importa num projeto de staging isolado, mede e renderiza o asset e dá um veredito contra o orçamento. A entrega de conteúdo de produção ainda não foi exercitada.
    state: available
  - name: Integração com Unity
    detail: Assets 2D entregues ao vivo num projeto Unity; pacotes 3D importam de forma nativa. A entrega de props texturizados de produção aguarda um asset finalizado por uma pessoa.
    state: available
  - name: Revisão visual por IA (VLM)
    detail: Imagens e quadros de vídeo vão para modelos de visão e linguagem como um segundo leitor. Ele nunca aprova nada sozinho — a concordância com o gabarito foi baixa demais para confiar.
    state: experimental
  - name: Criação procedural de VFX
    detail: Receitas de efeitos neutras de engine, exportadas para o Niagara da Unreal e para a Unity. O lado Unity é verificado só offline.
    state: experimental
  - name: Treinamento de LoRA e outros condicionamentos
    detail: Adiado para a v2.
    state: planned
architecture:
  caption: Ciclo de vida do asset. Uma validação reprovada devolve o asset para geração ou processamento; toda etapa grava no registro de proveniência.
  layers:
    - name: Pedido
      nodes:
        - label: Pedido YAML tipado
          detail: perfis de projeto e estilo, validados com Pydantic
    - name: Gerar
      nodes:
        - label: Provedores locais
          detail: ComfyUI / FLUX, SF3D, TRELLIS
        - label: Provedores na nuvem
          detail: opcionais, com preço consultado e limite
    - name: Escolher e processar
      nodes:
        - label: Seleção de candidato
          detail: escolha humana ou pontuação automática
        - label: Blender headless
          detail: limpeza, orçamento, LOD, UV, rig, bake
    - name: Validar e revisar
      nodes:
        - label: Portões de validação
          detail: técnica, licença, proveniência
        - label: Revisão humana
          detail: aprovação antes da exportação
    - name: Entregar
      nodes:
        - label: Exportador Unreal
          detail: FBX + validação em projeto de staging
        - label: Exportador Unity
          detail: pacotes 2D e 3D
    - name: Observar
      nodes:
        - label: Registro de proveniência
          detail: manifestos com hash, logs de execução
        - label: API e dashboard
          detail: fila de jobs, monitoramento de GPU e VRAM
updated: 2026-11-26
---

## Por que a proveniência vem primeiro

Modelos generativos tornam barato produzir um asset e caro provar que ele pode ser distribuído. O AssetPipeline trata isso como uma restrição de primeira classe. Cada modelo é registrado com a sua licença, cada arquivo recebe um hash e cada execução grava um manifesto do que produziu o quê. **Um asset feito com um modelo de licença desconhecida ou não comercial não pode ser exportado para um jogo.** Vários modelos populares de imagem para 3D foram deixados de fora de propósito por questões de licença.

## Como funciona

- **Local primeiro.** Tudo roda numa única GPU de 16 GB, um job por vez, com uma proteção que pausa o trabalho quando o espaço em disco fica baixo. Chamadas na nuvem são opcionais, conferidas contra o preço atual e limitadas.
- **Uma CLI, um ciclo de vida.** Uma única ferramenta de linha de comando cobre geração, seleção, processamento, validação, revisão, exportação, lotes e benchmarks, conduzida por uma máquina de estados tipada e apoiada em JSON Schemas.
- **A engine como juiz final.** Em vez de confiar no formato do arquivo, o caminho da Unreal importa o asset num projeto de staging isolado, mede e renderiza antes de dar o veredito.

## Limitações, sem rodeios

- Nenhum resultado 3D gerado na nuvem está liberado por licença para distribuição.
- A entrega em produção para a Unreal ainda não foi exercitada; o caminho da Unity aguarda um asset texturizado finalizado por uma pessoa.
- A revisão visual por IA continua apenas consultiva — a concordância medida com o gabarito foi baixa demais para deixá-la aprovar algo.
- Ainda não há CI, e a suíte de regressão completa não é executada a cada milestone.

## Por que não há galeria

Os resultados pertencem a dois jogos não lançados, e alguns foram feitos a partir de entradas de terceiros. Em vez de mostrar assets que não posso liberar para publicação, esta página descreve o pipeline com um diagrama.
