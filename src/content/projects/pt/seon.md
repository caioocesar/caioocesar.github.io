---
title: SEON
order: 3
status: in-development
statusNote: Projeto de pesquisa privado, não um produto. As milestones M1 a M3.4 estão concluídas; a M3.5 está em andamento. O código-fonte não é público.
tagline: Pesquisa sobre um agente pessoal de IA persistente, em que um núcleo determinístico detém toda a autoridade e os modelos de linguagem só interpretam e propõem.
summary: O SEON é um agente pessoal com uma identidade e uma memória de longo prazo que atravessam interfaces e modelos de linguagem. Os modelos são tratados como conselheiros substituíveis. Um núcleo determinístico valida cada intenção interpretada, executa tarefas duráveis e objetivos de várias etapas, delega trabalho de programação a agentes externos sob confinamento e verifica os resultados por conta própria. Um motor de evolução governado roda experimentos medidos e pode promover ou reverter o que aprende.
description: SEON, projeto de pesquisa privado sobre um agente pessoal de IA governado, escrito em Go — núcleo determinístico, motores de tarefas e objetivos, execução delegada e evolução governada.
role: Único desenvolvedor — pesquisa, arquitetura e implementação.
period: nov/2026 – presente
source: Repositório privado. Não disponível para uso.
stack:
  - Go
  - SQLite (Go puro)
  - MCP
  - WebAssembly (wazero)
  - LLMs locais e na nuvem
  - Interface de terminal
metrics:
  - value: ~88 mil
    label: linhas de Go (sem testes)
  - value: ~940
    label: funções de teste, benchmark e fuzz
  - value: M1 → M3.4
    label: milestones concluídas e validadas
  - value: '264'
    label: arquivos de teste em Go, incluindo suítes de regras de arquitetura e ponta a ponta
features:
  - name: Núcleo cognitivo
    detail: Um shell determinístico com modelos conselheiros — interpretação de intenções, metas, atenção, automodelo e montagem de contexto. O modelo propõe; a política do núcleo decide.
    state: available
  - name: Memória e reflexão
    detail: Um log de eventos assinado com memória derivada e pesquisável, consolidação, reflexão e apagamento criptográfico. A busca vetorial ainda é experimental.
    state: available
  - name: Mentes
    detail: Um modelo local na GPU do dono mais um perfil de referência na nuvem, usado em desenvolvimento e testes de aceitação, com passagem de contexto entre eles.
    state: available
  - name: Motor de tarefas
    detail: Tarefas duráveis com aprovações, recuperação após falhas e turnos concorrentes com reserva de recursos.
    state: available
  - name: Motor de objetivos
    detail: Planeja, escreve um programa, executa confinado, verifica o resultado e entrega. Validado com até seis etapas lineares.
    state: available
  - name: Execução delegada
    detail: Agentes de programação externos rodam em cópias descartáveis com confinamento de escrita no sistema operacional; o núcleo verifica a saída em vez de confiar nela.
    state: available
  - name: Governança
    detail: Permissões concedidas só pelo dono, aprovações em que um “sim” vale apenas para o que foi mostrado, log de auditoria assinado e somente-anexação, e um modo seguro.
    state: available
  - name: Motor de evolução
    detail: Encontra oportunidades de melhoria, roda experimentos avaliados pelo núcleo, promove ou reverte habilidades e propõe mudanças no próprio código em branches isoladas para revisão humana. Validado em execuções reais; evolução contínua não é afirmada.
    state: available
  - name: Interfaces
    detail: Um cliente de terminal e uma interface web só local, ambos falando com o núcleo por um único contrato autenticado.
    state: available
  - name: Ferramentas externas (MCP)
    detail: Cliente MCP restrito a ferramentas somente leitura liberadas pelo dono, e um servidor MCP com escopos por cliente. Nenhum serviço MCP externo foi demonstrado ainda.
    state: experimental
  - name: Permissões conversacionais e objetivos concorrentes (M3.5)
    detail: Um pedido de permissão ligado a uma operação específica (uma vez, sessão, sempre, negar) que retoma o trabalho depois da decisão do dono; objetivos concorrentes; pesquisa web ao vivo. O trabalho está em commits, mas a milestone não foi encerrada.
    state: in-progress
  - name: Malha distribuída, voz, dispositivos, apps
    detail: Direção de pesquisa de longo prazo.
    state: planned
architecture:
  caption: Arquitetura conceitual. A camada de governança envolve todo caminho entre a interpretação e a execução.
  note: Simplificada de propósito; interfaces internas e detalhes de segurança não são publicados.
  layers:
    - name: Corpos
      nodes:
        - label: Cliente de terminal
        - label: Interface web local
        - label: Clientes MCP
    - name: Núcleo
      nodes:
        - label: Núcleo cognitivo
          detail: interpretar → validar → a política decide
        - label: Governança
          detail: permissões, aprovações, auditoria assinada
    - name: Conselheiros e estado
      nodes:
        - label: Mentes
          detail: LLMs locais e na nuvem propõem
        - label: Memória e conhecimento
          detail: log de eventos assinado, fontes citadas
    - name: Trabalho
      nodes:
        - label: Motor de tarefas
          detail: durável, recuperável
        - label: Motor de objetivos
          detail: planos de várias etapas validados
    - name: Execução
      nodes:
        - label: Programas confinados
        - label: Agentes de programação delegados
        - label: Ferramentas somente leitura
    - name: Melhoria
      nodes:
        - label: Motor de evolução
          detail: experimento → promover ou reverter → revisão humana
updated: 2026-11-26
---

## O que o SEON investiga

A maioria dos frameworks de agentes deixa o modelo decidir o que fazer e acrescenta segurança em volta depois. O SEON inverte isso: o **núcleo é determinístico e detém toda a autoridade**. Os modelos de linguagem são conselheiros que interpretam um pedido e propõem um plano. O núcleo confere cada intenção interpretada contra vocabulários fechados e as palavras do próprio dono, decide segundo a política, executa por executores confinados e verifica os resultados por conta própria. A saída do modelo nunca é tratada como evidência.

Isso torna o modelo um recurso substituível: a mesma identidade, memória e regras continuam valendo quando se troca um modelo local por um na nuvem.

## Milestones

- **Fase 1 — M1.0 a M1.5 (concluída):** núcleo, mentes, memória, reflexão, conhecimento com citações e consolidação, além de um supervisor sem modelo e uma exportação criptografada e verificável do estado do agente.
- **Fase 2 — M2.0 a M2.8 (concluída):** execução de capacidades, agentes delegados seguros, motor de tarefas, concorrência, integrações, objetivos de uso geral, interface web e multimodalidade.
- **Fase 3 — M3.0 a M3.4 (concluída, com limites declarados):** base da evolução, aquisição de habilidades, expansão de capacidades, autorreparo comportamental e execução autônoma de metas. Numa execução, o SEON propôs uma correção para o próprio repositório que foi revisada e mesclada.
- **M3.5 (em andamento):** permissões conversacionais, uma visão de atividade ao vivo, objetivos concorrentes e pesquisa web. Não concluída.

## Limitações conhecidas

- Planos de metas têm no máximo seis etapas lineares, sem ramos paralelos.
- O autorreparo comportamental ainda precisa de uma reprodução fornecida por uma pessoa.
- Nenhum objetivo foi iniciado pelo próprio agente até agora; todas as execuções de evidência foram preparadas por um harness de testes.
- Os conectores somente leitura para contas pessoais foram testados com fixtures; só o conector do GitHub foi validado contra o serviço real.
- Prioridade para Windows. Os limites de processo no Linux e no macOS ainda estão em pesquisa.

## Por que isso importa no meu trabalho

O SEON é onde estudo como dar capacidades reais a um sistema de IA sem dar autoridade a ele: aprovações, trilhas de auditoria, confinamento e verificação. São as mesmas questões que qualquer equipe enfrenta ao colocar modelos de linguagem em software de produção.

<small>O SEON é um projeto de pesquisa independente e não tem relação com a SEON Technologies nem com qualquer outra empresa que use esse nome.</small>
