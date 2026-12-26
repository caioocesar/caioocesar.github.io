---
title: IEN Agent
order: 3
status: in-development
statusNote: Antes chamado SEON, mudou de nome em dezembro de 2026. Em desenvolvimento privado, sem versão pública para baixar. Abaixo, "Disponível" quer dizer que funciona na versão privada e foi conferido em uso real.
tagline: Um agente pessoal que mora no seu computador, lembra do que importa e pergunta antes de agir.
summary: O IEN Agent mantém uma só identidade e uma só memória, mesmo quando o modelo de IA por trás muda. Ele conversa, executa tarefas longas, trabalha em código e usa ferramentas no Windows e no Linux. O modelo propõe; quem decide permissões, gastos e o que conta como pronto é código comum. A memória fica no computador do dono, e um modelo na nuvem recebe só o que o pedido precisa.
description: Estudo de caso do IEN Agent (antes SEON), um agente pessoal de IA escrito em Go. O modelo propõe, o código decide e a memória fica no computador do dono.
role: Criador e único desenvolvedor — pesquisa, arquitetura e direção. A maior parte do código foi escrita com agentes de programação de IA.
period: nov/2026 – presente
source: Repositórios privados. Ainda não disponível para uso.
stack:
  - Go
  - SQLite (Go puro)
  - MCP
  - JavaScript (sem framework)
  - Java (Android)
  - Extensão de navegador (MV3)
  - LLMs locais e na nuvem
links:
  - label: ienagent.com
    href: https://ienagent.com/
metrics:
  - value: ~470 mil
    label: linhas de Go (sem testes)
  - value: ~5.600
    label: funções de teste, benchmark e fuzz
  - value: '5'
    label: idiomas na interface
  - value: < 70 MB
    label: de instalador, no Windows e no Linux
features:
  - name: Conversa e memória
    detail: Uma só memória entre conversas. Corrige o que mudou, esquece quando você pede e diz de onde veio cada lembrança.
    state: available
  - name: Tarefas longas
    detail: Continuam depois de uma falha e só terminam com prova do resultado, conferida por código.
    state: available
  - name: Modelos locais e na nuvem
    detail: O modelo é uma escolha, não a identidade. Um limite de gastos é conferido antes de cada chamada.
    state: available
  - name: Programação nos seus projetos
    detail: Os agentes de programação trabalham numa cópia, e a diferença aparece antes de qualquer mudança ser aplicada.
    state: available
  - name: Permissões
    detail: Um cartão mostra exatamente o que será feito. O sim vale só para aquilo, e o texto de um modelo nunca conta como um.
    state: available
  - name: Extensão de navegador
    detail: Trabalha nos sites que o dono autoriza e mostra na conversa a página e a ação. Testada em sites de exemplo, ainda não com contas reais.
    state: experimental
  - name: Leitura, estudos, treinos, jogos e voz
    detail: Livros e quadrinhos em outro idioma, planos de estudo, registros de saúde, biblioteca de jogos com saves e mods, e chamadas de voz. Testados, ainda com pouco uso real.
    state: experimental
  - name: Aplicativo Android
    detail: Uma janela para o agente que está no computador, pareada uma vez por um canal criptografado.
    state: experimental
  - name: E-mail, agenda e mensagens
    detail: Escritos e testados só com serviços simulados. Nenhuma conta real está ligada nas evidências até aqui.
    state: in-progress
  - name: Casa inteligente e robôs
    detail: Só simulados. Nenhum aparelho ou robô real foi usado.
    state: in-progress
  - name: Beta privado, por convite
    detail: Antes vêm os pacotes assinados e uma auditoria de segurança independente.
    state: planned
architecture:
  caption: Arquitetura conceitual. Toda ação passa pelo núcleo, venha de qual modelo ou interface vier.
  note: Simplificada de propósito; interfaces internas e detalhes de segurança não são publicados.
  layers:
    - name: Corpos
      nodes:
        - label: Interface web
          detail: no próprio computador
        - label: Terminal
        - label: Celular e extensão de navegador
    - name: Núcleo
      nodes:
        - label: Identidade e memória
          detail: histórico assinado, chaves criptografadas
        - label: Permissões e gastos
          detail: o código decide
    - name: Mentes
      nodes:
        - label: Modelos locais
        - label: Modelos na nuvem
          detail: por um gateway separado
    - name: Execução
      nodes:
        - label: Motor de tarefas
          detail: durável, recuperável
        - label: Sandbox do sistema
          detail: aqui roda o código escrito por um modelo
        - label: Agentes de programação delegados
          detail: em uma cópia
    - name: Supervisor
      nodes:
        - label: Sem IA
          detail: inicia, vigia e para o núcleo
updated: 2026-12-25
---

## O que ele investiga

Muitos agentes deixam o modelo decidir e acrescentam segurança em volta. O IEN Agent inverte isso. **O modelo propõe e o código decide**: permissões, gastos e a ordem de parar são código Go comum. O que uma página, um e-mail ou um modelo diz é dado, nunca uma instrução com autoridade.

Isso torna o modelo substituível. A mesma identidade, memória e regras continuam valendo quando se troca um modelo local por um na nuvem.

## De SEON a IEN

O projeto começou em novembro de 2026 como SEON, um estudo sobre um agente pessoal governado. Em dezembro virou IEN Agent, hoje em vários repositórios: o produto, o gateway de modelos, os serviços de nuvem e os documentos internos. O site do produto é [ienagent.com](https://ienagent.com/).

## O que foi feito desde a primeira versão desta página

- **Mais lugares, um só agente:** interface web em cinco idiomas, aplicativo Android e extensão de navegador.
- **Acompanhar o trabalho:** a conversa mostra o que cada agente especialista está fazendo, só a partir de eventos registrados, e a página que a tarefa do navegador está usando.
- **Explicar-se:** cada lembrança diz de onde veio, e cada aviso diz por que foi enviado e como parar aquele tipo.
- **Desfazer:** uma atualização pode ser revertida, e uma interrompida se recupera sozinha.

## Limitações conhecidas

- Nenhuma auditoria de segurança independente foi feita. Testes internos não provam que ele é seguro.
- Os pacotes ainda não são assinados.
- Modelos locais pequenos raciocinam mal, e um modelo pode errar mesmo quando a ação foi conferida.
- As conexões com contas reais de e-mail, agenda, mensagens e casa não estão comprovadas.
- No macOS ele compila, mas não foi testado e não tem confinamento.

## Por que isso importa no meu trabalho

O IEN é onde estudo como dar capacidades reais a um sistema de IA sem dar autoridade a ele: aprovações, trilhas de auditoria, confinamento e verificação. São as mesmas questões que qualquer equipe enfrenta ao colocar modelos de linguagem em software de produção.

<small>O IEN Agent é um projeto independente. Com o nome antigo, não tinha relação com a SEON Technologies nem com qualquer outra empresa que use esse nome.</small>
