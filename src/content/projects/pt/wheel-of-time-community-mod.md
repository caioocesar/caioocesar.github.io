---
title: Wheel of Time Community Mod
order: 5
status: in-development
statusNote: Não oficial e experimental. Medido em uma única máquina, ainda sem versão final nem instalador. Nada aqui é afiliado ou endossado pelos detentores dos direitos do jogo, e o repositório não contém conteúdo do jogo.
tagline: Um projeto de engenharia público e não oficial que moderniza um jogo de 1999 em Unreal Engine 1 com um novo renderizador Direct3D 11, um modo cooperativo e as ferramentas para compilar e verificar tudo.
summary: O jogo de 1999 usa uma engine de código fechado, um renderizador que limita as texturas a 256 x 256 e arte paletizada de 8 bits. Este projeto investiga até onde é possível modernizá-lo sem modificar seus executáveis nem redistribuir nenhum conteúdo. Um dispositivo de renderização Direct3D 11 próprio é carregado pelo jogo sem modificações, um pacote UnrealScript adiciona um modo cooperativo para quatro jogadores apenas herdando as classes do próprio jogo, e ferramentas em Python compilam, verificam e testam tudo em uma cópia isolada da instalação do próprio usuário.
description: Modernização open source não oficial de um jogo de 1999 em Unreal Engine 1 — renderizador Direct3D 11 em C++, modo cooperativo em UnrealScript e ferramentas em Python. Sem conteúdo do jogo.
role: Único desenvolvedor — arquitetura, renderizador, mod e ferramentas. Construído com assistentes de código com IA sob minha direção; cada resultado só é registrado depois de executado.
period: out/2026 – presente
source: Repositório público (MIT; zlib para os arquivos derivados de um renderizador open source).
stack:
  - C++ (MSVC, x86)
  - Direct3D 11 / HLSL
  - UnrealScript (Unreal Engine 1)
  - Python
  - NumPy / Pillow
  - GitHub Actions
links:
  - label: Código no GitHub
    href: https://github.com/caioocesar/wot-community-mod
  - label: Arquitetura (em inglês)
    href: https://github.com/caioocesar/wot-community-mod/blob/main/docs/architecture.md
  - label: Limitações conhecidas (em inglês)
    href: https://github.com/caioocesar/wot-community-mod/blob/main/docs/limitations.md
metrics:
  - value: 2048²
    label: tamanho de textura desenhado em resolução total. O renderizador original limita seus pools a 256²
  - value: '140'
    label: testes unitários, executados no CI junto com uma trava que rejeita arquivos do jogo
  - value: '77'
    label: registros de decisão de arquitetura escritos
  - value: '0'
    label: arquivos do jogo no repositório — garantido por uma trava de pre-commit e de CI
features:
  - name: Dispositivo de renderização Direct3D 11
    detail: Carregado pelo jogo sem modificações no lugar do renderizador original. Coincide com o original em câmeras fixas (erro absoluto médio de 2,9 e 3,8) e ficou estável em 66 execuções de clientes multiplayer em um único PC.
    state: experimental
  - name: Texturas de alta resolução e cor real
    detail: Um canal paralelo substitui texturas paletizadas por imagens RGBA, carregadas em thread separada e guardadas em cache como DDS BC7/BC5/BC4. Verificado com texturas de teste; nenhuma arte de produção é distribuída nem alegada.
    state: experimental
  - name: Iluminação e efeitos
    detail: Luzes de magia por pixel com mapas de sombra, oclusão ambiente, brilho, distorção em espaço de tela, chamas por ray marching e fitas na GPU, cada um com chave própria e custo medido. A qualidade visual ainda aguarda revisão.
    state: experimental
  - name: Modo Cooperative Survival
    detail: 73 classes UnrealScript — diretor de ondas com autoridade no servidor, estado replicado, HUD gráfico e menus com mouse. Verificado com até quatro clientes apenas em loopback.
    state: experimental
  - name: Ferramentas de inspeção somente leitura e trava do repositório
    detail: Um leitor de pacotes que abre os arquivos do jogo apenas para leitura e os reduz a identificadores, mais uma trava que recusa conteúdo do jogo no Git. Coberto por testes unitários com fixtures sintéticas.
    state: available
  - name: Harness de build e teste em cópia de trabalho
    detail: Verifica uma cópia da instalação arquivo por arquivo, compila o mod com o compilador do próprio jogo e executa um servidor com vários clientes em um desktop invisível, coletando evidências.
    state: experimental
  - name: Jogo em LAN e na internet
    detail: Nunca testado. A evidência é apenas em loopback.
    state: planned
  - name: Instalador e versões para jogadores
    detail: Ainda não existem. O fluxo suportado é uma cópia de trabalho para desenvolvedores.
    state: planned
architecture:
  caption: Como as peças se encaixam. O jogo original nunca é modificado; tudo é aditivo e construído em uma cópia verificada.
  layers:
    - name: O jogo do usuário
      nodes:
        - label: Executáveis originais
          detail: nunca modificados nem redistribuídos
        - label: Pacotes originais
          detail: herdados, nunca editados
    - name: O mod
      nodes:
        - label: Dispositivo de renderização
          detail: C++ / Direct3D 11, carregado pelo nome da classe
        - label: Modo cooperativo
          detail: UnrealScript, com autoridade no servidor
    - name: Ferramentas
      nodes:
        - label: Harness de cópia de trabalho
          detail: copiar, verificar, compilar, perfis, execuções multiplayer
        - label: Inspeção e trava
          detail: leitura somente leitura de pacotes e PE
    - name: Verificação
      nodes:
        - label: 140 testes unitários
          detail: fixtures sintéticas, compilação offline de shaders
        - label: CI
          detail: testes, análise estática, varredura de segredos e caminhos
  note: O renderizador lê o estado dos efeitos a partir dos objetos do jogo por meio da reflexão da engine. Nenhum dado de renderização trafega pela rede.
updated: 2026-11-26
---

## Por que este é um problema de engenharia interessante

Não existe código-fonte da engine deste jogo nem documentação das mudanças que seus desenvolvedores fizeram no Unreal Engine 1. Um renderizador escrito para a engine padrão não carrega: o layout dos objetos é diferente daquele para o qual ele foi escrito. O trabalho é, em grande parte, medir — e depois tornar impossível quebrar em silêncio as suposições que essa medição produziu.

## Problemas resolvidos, com a evidência

- **O limite de textura de 256 x 256.** Rastreei a origem até uma constante de compilação que dimensiona os pools de textura do driver original, e é por isso que nenhum wrapper de Direct3D remove o limite. Alterar o driver seria frágil e não redistribuível; a solução é um novo dispositivo de renderização que recebe texturas em resolução total.
- **Uma ABI de engine diferente da pública.** A classe base de objetos do jogo tem sete funções virtuais a mais, o dispositivo de renderização é 16 bytes maior e seus booleanos de configuração usam máscaras de bits diferentes. Tudo isso foi medido, está codificado no build e é checado na inicialização. Os cabeçalhos da Epic nunca são redistribuídos: o build os copia do clone do próprio usuário e os altera em uma pasta fora do repositório.
- **Um bug escondido por uma suposição.** Desligar um recurso estava documentado como restaurar o caminho original, mas as máscaras de bits da engine faziam com que isso nunca acontecesse. Descoberto durante as medições, corrigido e verificado.
- **Iluminação que mudava com a câmera.** Duas causas no renderizador: constantes desatualizadas por nó de cena e profundidade em meia precisão. As mesmas superfícies mediram 0,739 contra 0,992 sob a mesma iluminação; depois da correção, todas as poses ficaram entre 0,984 e 1,012.
- **Travadas no carregamento.** Decodificar texturas na thread de renderização custava 349 ms. Uma thread de trabalho mais caches DDS pré-gerados reduziram o carregamento para 5 a 6 ms, sem nenhum quadro acima do quadro de captura.

## Limites

O projeto nunca modifica nem redistribui o jogo. Ele não contém executáveis, pacotes, mapas, texturas, sons, scripts nem capturas de tela do jogo. Antes da publicação, comparei localmente os 103 arquivos UnrealScript com o script embutido no próprio jogo e encontrei apenas fragmentos curtos e idiomáticos, como um laço sobre a lista de pawns. Isso é evidência de apoio, não parecer jurídico, e o repositório diz isso.

## Limitações honestas

- Tudo foi medido em um único PC com Windows 11, uma GPU e uma edição do jogo.
- A evidência de multiplayer é apenas em loopback. Jogo em LAN e na internet não foi testado.
- O modo de tela cheia sem bordas foi verificado apenas em um desktop invisível.
- Os resultados visuais ainda aguardam minha revisão. Nenhuma arte retexturizada ou feita com IA foi aceita, então nenhuma é publicada.
- Dados opcionais de efeitos do meu pipeline privado e separado não são publicados enquanto a revisão de licenciamento deles estiver aberta.

## Por que não há galeria

Capturas de tela do jogo contêm conteúdo protegido por direitos autorais de terceiros, e não as liberei para redistribuição. O diagrama de arquitetura acima é meu. O repositório documenta cada medição.

## Como foi construído

Eu dirigi o trabalho e assistentes de código com IA escreveram boa parte do código. A regra do projeto é que um resultado só é registrado depois que o código foi executado e o resultado observado, e afirmações não verificadas permanecem rotuladas como tal.
