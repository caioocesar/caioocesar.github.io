---
title: IEN Agent
order: 3
status: in-development
statusNote: Formerly SEON, renamed in December 2026. In private development, with no public version to download. Below, "Available" means it works in the private version and was checked in real use.
tagline: A personal agent that lives on your computer, remembers what matters and asks before it acts.
summary: IEN Agent keeps one identity and one memory while the AI model behind it can change. It talks, runs long tasks, works on code and uses tools on Windows and Linux. A model proposes; ordinary code decides permissions, budgets and what counts as done. The memory stays on the owner's computer, and a cloud model receives only what a request needs.
description: Case study of IEN Agent (formerly SEON), a personal AI agent written in Go. The model proposes, code decides, and the memory stays on the owner's computer.
role: Creator and sole developer — research, architecture and direction. Most of the code was written with AI coding agents.
period: Nov 2026 – present
source: Private repositories. Not available for use yet.
stack:
  - Go
  - SQLite (pure Go)
  - MCP
  - JavaScript (no framework)
  - Java (Android)
  - Browser extension (MV3)
  - Local & cloud LLMs
links:
  - label: ienagent.com
    href: https://ienagent.com/en/
metrics:
  - value: ~470k
    label: lines of Go (non-test)
  - value: ~5,600
    label: test, benchmark and fuzz functions
  - value: '5'
    label: interface languages
  - value: < 70 MB
    label: installer download on Windows and on Linux
features:
  - name: Conversation and memory
    detail: One memory across conversations. It corrects what changed, forgets when asked, and says where each memory came from.
    state: available
  - name: Long tasks
    detail: Tasks continue after a crash and end only with proof of the result, checked by code.
    state: available
  - name: Local and cloud models
    detail: The model is a choice, not the identity. A spending limit is checked before each call.
    state: available
  - name: Coding in your projects
    detail: Coding agents work on a copy, and the difference is shown before anything is applied.
    state: available
  - name: Permissions
    detail: A card shows exactly what will be done. A yes covers only that, and the text of a model never counts as one.
    state: available
  - name: Browser extension
    detail: Works on sites the owner authorises, and shows the page and the action in the conversation. Tested on example sites, not yet with real accounts.
    state: experimental
  - name: Reading, studies, training, games and voice
    detail: Books and comics in another language, study plans, health records, a game library with saves and mods, and voice calls. Tested, and still short of enough real use.
    state: experimental
  - name: Android app
    detail: A window to the agent on the computer, paired once over an encrypted channel.
    state: experimental
  - name: E-mail, calendar and messaging
    detail: Written and tested against simulated services only. No real account is connected in the evidence so far.
    state: in-progress
  - name: Smart home and robots
    detail: Simulated only. No real device or robot was used.
    state: in-progress
  - name: Private beta, by invitation
    detail: Signed packages and an independent security audit come first.
    state: planned
architecture:
  caption: Conceptual architecture. Every action passes through the core, whichever model or interface it came from.
  note: Simplified on purpose; internal interfaces and security details are not published.
  layers:
    - name: Bodies
      nodes:
        - label: Web interface
          detail: on the computer
        - label: Terminal
        - label: Phone and browser extension
    - name: Core
      nodes:
        - label: Identity and memory
          detail: signed history, encrypted keys
        - label: Permissions and budgets
          detail: code decides
    - name: Minds
      nodes:
        - label: Local models
        - label: Cloud models
          detail: through a separate gateway
    - name: Execution
      nodes:
        - label: Task engine
          detail: durable, recoverable
        - label: OS sandbox
          detail: code written by a model runs here
        - label: Delegated coding agents
          detail: on a copy
    - name: Supervisor
      nodes:
        - label: No AI
          detail: starts, watches and stops the core
updated: 2026-12-25
---

## What it explores

Many agents let the model decide and add safety around it. IEN Agent inverts that. **The model proposes and code decides**: permissions, budgets and the order to stop are ordinary Go code. What a page, an e-mail or a model says is data, never an instruction with authority.

This makes the model replaceable. The same identity, memory and rules survive a change from a local model to a cloud one.

## From SEON to IEN

The project began in November 2026 as SEON, a study of a governed personal agent. In December it became IEN Agent, now several repositories: the product, the model gateway, the cloud services and the internal documents. The product's own site is [ienagent.com](https://ienagent.com/en/).

## What was built since the first version of this page

- **More places, one agent:** a web interface in five languages, an Android app and a browser extension.
- **Following the work:** the conversation shows what each specialist agent is doing, from recorded events only, and the page the browser task is using.
- **Explaining itself:** each memory says where it came from, and each notice says why it was sent and how to stop that kind.
- **Undoing:** an update can be rolled back, and an interrupted one recovers by itself.

## Known limitations

- No independent security audit was made. Internal tests do not prove that it is safe.
- Packages are not signed yet.
- Small local models reason poorly, and a model can be wrong even when an action was checked.
- Connections to real mail, calendar, messaging and home accounts are not proven.
- On macOS it compiles, but it is not tested and has no confinement.

## Why it matters for my work

IEN is where I study how to give an AI system real capabilities without giving it authority: approval, audit trails, confinement and verification. Any team faces the same questions when it puts language models into production software.

<small>IEN Agent is an independent project. Under its former name it had no relation to SEON Technologies or any other company using that name.</small>
