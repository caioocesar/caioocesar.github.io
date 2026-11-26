---
title: CatScribe Translate
order: 1
status: public-beta
statusNote: O app desktop é um beta público e gratuito. O CatScribe Cloud (contas, créditos, jobs no servidor) está em QA privado e não está aberto ao público.
tagline: Um ambiente de tradução offline-first para livros, documentos, legendas e quadrinhos, com engines locais e refinamento opcional por IA.
summary: O CatScribe Translate é um ambiente desktop de tradução assistida por computador (CAT). Ele importa arquivos EPUB, DOCX, PDF e de legenda inteiros, traduz com engines locais, mantém a terminologia consistente com glossários e memória de tradução e exporta o resultado com a estrutura original preservada. Modelos de linguagem locais ou na nuvem podem fazer uma etapa de refinamento, com uma proteção que os impede de quebrar o texto em silêncio.
description: Estudo de caso do CatScribe Translate, ambiente desktop offline-first para traduzir livros, documentos e legendas, feito com Tauri, React, Node e Python.
role: Criador e único desenvolvedor — produto, arquitetura, implementação e engenharia de release.
period: nov/2025 – presente
source: Repositório privado. Um protótipo público inicial está nos links abaixo.
logo: ../../../assets/catscribe/logo.png
stack:
  - TypeScript
  - React
  - Tauri 2 (Rust)
  - Node.js
  - Python
  - SQLite
  - Cloudflare Workers
  - Vitest
  - Playwright
links:
  - label: catscribetranslate.com
    href: https://catscribetranslate.com/
  - label: Protótipo inicial (GitHub)
    href: https://github.com/caioocesar/catscribe-translate-prototype
metrics:
  - value: 3.500+
    label: commits desde nov/2025
  - value: ~950
    label: arquivos de teste no monorepo
  - value: '3'
    label: runtimes em um só app desktop — Rust, Node, Python
  - value: '6'
    label: idiomas de interface
features:
  - name: Tradução de documentos — EPUB, DOCX, PDF
    detail: O arquivo inteiro é dividido em segmentos, traduzido em blocos e exportado no formato original com a estrutura preservada. Jobs de até 15.000 segmentos.
    state: beta
  - name: Tradução de legendas — SRT, VTT, ASS
    detail: Os tempos são mantidos, a velocidade de leitura (caracteres por segundo) é verificada e um editor de linha do tempo permite ajustes manuais.
    state: beta
  - name: Tradução automática offline
    detail: Engines locais (Argos/OPUS-MT por padrão, MarianMT, NLLB, LibreTranslate) rodam na máquina do usuário, sem enviar o texto para fora.
    state: beta
  - name: Modelos de linguagem locais
    detail: Integração com Ollama e LM Studio, com recomendação de modelos de acordo com o hardware detectado.
    state: beta
  - name: Provedores de nuvem opcionais
    detail: Adaptadores para OpenAI, Anthropic, Gemini, DeepL e Google, usados só quando o usuário os configura.
    state: beta
  - name: Glossários e memória de tradução
    detail: Grupos de glossário com importação/exportação CSV, termos protegidos da engine e restaurados após a tradução, além de memória de tradução.
    state: beta
  - name: Avaliação de qualidade
    detail: BLEU em todo job; COMET como worker local opcional.
    state: beta
  - name: OCR de PDFs escaneados
    detail: Extração de texto com Tesseract antes da tradução.
    state: beta
  - name: Tradução de quadrinhos e mangás
    detail: Detecção de texto com PaddleOCR, remoção de texto em fundos lisos, novo letreiramento e exportação. Fica atrás de uma flag de desenvolvedor no beta desktop.
    state: experimental
  - name: OCR de legendas embutidas no vídeo
    detail: Extrai legendas gravadas nos quadros do vídeo para tradução.
    state: experimental
  - name: CatScribe Cloud
    detail: App web com contas, um registro de créditos assinado e uma fila de jobs no banco (leasing, retentativas, dead-letter) executando jobs em GPU. Apenas QA privado; o cadastro está fechado.
    state: in-progress
  - name: Apps móveis e download para macOS
    detail: Anunciados no site como futuros.
    state: planned
architecture:
  caption: Arquitetura em alto nível do app desktop e do serviço opcional na nuvem.
  note: O CatScribe Cloud está em QA privado. O app desktop funciona totalmente offline sem ele.
  layers:
    - name: Interface
      nodes:
        - label: App React
          detail: Vite, Tailwind, Radix, Tiptap, i18next — compartilhado entre desktop e web
    - name: Shell desktop
      nodes:
        - label: Tauri 2 (Rust)
          detail: comandos nativos, supervisão de processos, SQLite local
    - name: Serviços locais
      nodes:
        - label: Backend Node
          detail: API só em loopback, leitura e exportação de arquivos, pipeline de jobs
        - label: Glossário e memória
          detail: proteção e restauração de termos, memória de tradução
    - name: Engines
      nodes:
        - label: Engine de tradução (Python)
          detail: Argos / ONNX / CTranslate2
        - label: Worker de qualidade
          detail: pontuação COMET
        - label: Worker de visão
          detail: PaddleOCR, Tesseract, OpenCV
        - label: Provedores de modelos
          detail: Ollama, LM Studio, APIs de nuvem opcionais
    - name: Nuvem (QA privado)
      nodes:
        - label: API em Cloudflare Workers
          detail: autenticação, fila de jobs no D1, registro de créditos
        - label: Workers de GPU
          detail: jobs serverless de documentos e OCR
gallery:
  - src: ../../../assets/catscribe/file_translation.png
    alt: Tela de tradução de arquivos do CatScribe no modo escuro, com área para soltar arquivos EPUB, DOCX e PDF, uma barra de carga estimada do hardware e seletores de provedor (Argos, local), idioma de origem e destino, perfil de tradução e formato de saída.
    caption: Tradução de arquivos — engine local Argos, de inglês para português do Brasil, com estimativa de carga do hardware antes de iniciar o job.
  - src: ../../../assets/catscribe/models.png
    alt: Tela de modelos do CatScribe mostrando o perfil de hardware detectado (RAM, GPU, uso de disco) e uma lista de modelos de linguagem locais recomendados, com botões de download.
    caption: Modelos — detecção de hardware e LLMs locais recomendados, 100% offline.
  - src: ../../../assets/catscribe/visual-editor.png
    alt: Editor de tradução visual do CatScribe em português, mostrando uma página de quadrinho sintética cujos balões foram detectados, limpos e reescritos em português, com a lista de regiões de texto à direita.
    caption: Tradução visual (experimental) numa página de teste sintética — balões detectados e reescritos em português.
  - src: ../../../assets/catscribe/workspace-home-pt.png
    alt: Início do workspace do CatScribe no tema claro com a interface em português, com atalhos para tradução rápida, de arquivos e de legendas, glossários, provedores e traduções anteriores.
    caption: Início do workspace no tema claro, com a interface em português do Brasil.
updated: 2026-11-26
---

## O problema

Traduzir um livro ou qualquer documento longo com ferramentas de chat ou tradução automática por colagem não funciona bem. O limite de colagem obriga a picotar o texto, nomes e termos mudam de um capítulo para outro, a formatação se perde e o manuscrito inteiro vai parar num servidor de terceiros. Legendas trazem regras de tempo e tamanho de linha; quadrinhos trazem texto desenhado na arte.

## A abordagem

O CatScribe trata tradução como um fluxo de documento, não como conversa. O arquivo é importado inteiro, dividido em segmentos, traduzido por uma engine local, opcionalmente refinado por um modelo de linguagem, revisado segmento a segmento e exportado de volta no formato original. Glossários mantêm a terminologia estável ao longo de centenas de páginas, e a memória de tradução reaproveita decisões anteriores.

O caminho padrão é **offline**: as engines de tradução automática e os LLMs opcionais rodam no hardware do próprio usuário. Provedores de nuvem são opcionais, configurados pelo usuário e nunca obrigatórios.

## Desafios técnicos

### Preservar termos do glossário durante a tradução automática

Os termos do glossário são substituídos por tokens antes da tradução e restaurados depois. Algumas engines às vezes entravam em loop num token, e a restauração colava o termo em sequências como `termotermo…`, que leitores de e-book não conseguem quebrar. Rastreei o problema numa análise de causa raiz e corrigi em dois níveis: tokens repetidos são colapsados e os termos são restaurados com o espaçamento correto nos limites de palavra. As duas correções têm testes de regressão. Uma correção relacionada impediu que a engine destruísse os tokens e quebrasse parágrafos no meio da frase.

### Proteção no refinamento por LLM

Um modelo de linguagem pode melhorar a fluência, mas também pode perder um número, inventar uma tag ou juntar duas falas de legenda. Cada segmento refinado passa por uma verificação determinística: se um token, tag, URL, número ou termo do glossário foi perdido ou inventado, ou se a quantidade de segmentos mudou, o refinamento é rejeitado e a tradução original é mantida. Uma correção posterior passou a detectar delimitadores do prompt que o modelo tinha *traduzido* e vazado para o texto da legenda.

### Um contrato único para os modos de tradução

Os modos rápido, equilibrado e de qualidade máxima são definidos num único contrato versionado com flags explícitas, para que o comportamento nunca dependa de um rótulo traduzido da interface.

### Divisão de frases sem perder texto

Divisores estatísticos perdiam frases ou cortavam após abreviações como “Mr.” e “U.S.”. Um divisor baseado em regras chegou a zero omissões nos dois sentidos num conjunto de teste de cerca de 1.800 segmentos.

### Três runtimes num só app instalável

O app desktop distribui juntos um shell em Rust, um serviço Node e engines em Python. Isso exigiu supervisão de processos, um wheelhouse Python offline, canais de release separados para download direto e Microsoft Store, avisos de licença de terceiros e smoke tests executados contra o app empacotado, com dados isolados.

### Escolha de engines com medições

As engines foram comparadas no benchmark FLORES-200 (inglês ↔ português) com chrF++ e BLEU, incluindo throughput em CPU e GPU, antes de definir os padrões.

## Estado atual

- **Desktop:** beta público e gratuito para Windows e Linux, com download pelo site. Existem builds para macOS, mas não são distribuídas.
- **CatScribe Cloud:** um produto web separado, com contas e jobs em GPU no servidor. Roda num ambiente de staging em QA privado, com cadastro fechado. Não está disponível publicamente e não tem preços publicados.
- **Quadrinhos e OCR de legendas embutidas** são experimentais e ainda não aparecem para usuários comuns.

## Como foi construído

Projetei e construí o CatScribe sozinho, usando agentes de programação com IA como parte do fluxo de trabalho. Arquitetura, decisões de produto, revisão, estratégia de testes e releases são meus; cerca de um terço dos commits tem um trailer de coautoria de IA.
