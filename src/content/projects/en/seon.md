---
title: SEON
order: 3
status: in-development
statusNote: A private research project, not a product. Milestones M1 to M3.4 are complete; M3.5 is in progress. Source code is not public.
tagline: Research on a persistent personal AI agent in which a deterministic core holds all authority and language models only interpret and propose.
summary: SEON is a personal agent with one long-term identity and memory that carries across interfaces and across language models. Models are treated as swappable advisors. A deterministic core validates every interpreted intent, runs durable tasks and multi-step objectives, delegates coding work to external agents under confinement, and verifies results itself. A governed evolution engine runs measured experiments and can promote or roll back what it learns.
description: SEON, a private research project on a governed personal AI agent written in Go — deterministic core, task and objective engines, delegated execution and a governed evolution engine.
role: Sole developer — research, architecture and implementation.
period: Nov 2026 – present
source: Private repository. Not available for use.
stack:
  - Go
  - SQLite (pure Go)
  - MCP
  - WebAssembly (wazero)
  - Local & cloud LLMs
  - Terminal UI
metrics:
  - value: ~88k
    label: lines of Go (non-test)
  - value: ~940
    label: test, benchmark and fuzz functions
  - value: M1 → M3.4
    label: milestones completed and validated
  - value: '264'
    label: Go test files, including architecture-rule and end-to-end suites
features:
  - name: Cognitive core
    detail: A deterministic shell with model advisors — intent interpretation, goals, attention, a self-model and context building. The model proposes; the core's policy decides.
    state: available
  - name: Memory and reflection
    detail: A signed event log with derived, searchable memory, consolidation, reflection and cryptographic erasure. Vector recall is still experimental.
    state: available
  - name: Minds
    detail: A local model on the owner's GPU plus a cloud reference profile used for development and acceptance runs, with handoff between them.
    state: available
  - name: Task engine
    detail: Durable tasks with approvals, crash recovery and concurrent turns with resource reservations.
    state: available
  - name: Objective engine
    detail: Plans, writes a program, runs it confined, verifies the result and delivers it. Validated up to six linear steps.
    state: available
  - name: Delegated execution
    detail: External coding agents run on disposable copies under OS write confinement; the core verifies their output instead of trusting it.
    state: available
  - name: Governance
    detail: Owner-only grants, approval gates where a “yes” covers only what was shown, an append-only signed audit log and a safe mode.
    state: available
  - name: Evolution engine
    detail: Finds improvement opportunities, runs experiments scored by the core, promotes or rolls back skills and proposes changes to its own code on isolated branches for human review. Validated in real runs; continuous evolution is not claimed.
    state: available
  - name: Interfaces
    detail: A rich terminal client and a local-only web UI, both talking to the core through one authenticated contract.
    state: available
  - name: External tools (MCP)
    detail: MCP client restricted to owner-allowlisted read-only tools, and an MCP server with per-client scopes. No external MCP service demonstrated yet.
    state: experimental
  - name: Conversational permissions and concurrent objectives (M3.5)
    detail: A permission request bound to one specific operation (once, session, always, deny) that resumes the work after the owner decides; concurrent objectives; live web research. Work is committed but the milestone is not closed.
    state: in-progress
  - name: Distributed mesh, voice, devices, apps
    detail: Long-term research direction.
    state: planned
architecture:
  caption: Conceptual architecture. The governance layer wraps every path from interpretation to execution.
  note: Simplified on purpose; internal interfaces and security details are not published.
  layers:
    - name: Bodies
      nodes:
        - label: Terminal client
        - label: Local web UI
        - label: MCP clients
    - name: Core
      nodes:
        - label: Cognitive core
          detail: interpret → validate → policy decides
        - label: Governance
          detail: grants, approvals, signed audit
    - name: Advisors & state
      nodes:
        - label: Minds
          detail: local and cloud LLMs propose
        - label: Memory & knowledge
          detail: signed event log, cited sources
    - name: Work
      nodes:
        - label: Task engine
          detail: durable, recoverable
        - label: Objective engine
          detail: validated multi-step plans
    - name: Execution
      nodes:
        - label: Confined programs
        - label: Delegated coding agents
        - label: Read-only tools
    - name: Improvement
      nodes:
        - label: Evolution engine
          detail: experiment → promote or roll back → human review
updated: 2026-11-26
---

## What SEON explores

Most agent frameworks let the model decide what to do and wrap safety around it afterwards. SEON inverts that: the **core is deterministic and holds all authority**. Language models are advisors that interpret a request and propose a plan. The core checks every interpreted intent against closed vocabularies and the owner's own words, decides according to policy, executes through confined executors, and verifies outcomes itself. Model output is never treated as evidence.

This makes the model a replaceable resource: the same identity, memory and rules survive a switch from a local model to a cloud one.

## Milestones

- **Phase 1 — M1.0 to M1.5 (complete):** core, minds, memory, reflection, knowledge with citations and consolidation, plus a model-free supervisor and an encrypted, verifiable export of the agent's state.
- **Phase 2 — M2.0 to M2.8 (complete):** capability execution, secure delegated agents, the task engine, concurrency, integrations, general-purpose objectives, the web UI and multimodality.
- **Phase 3 — M3.0 to M3.4 (complete, with stated limits):** evolution foundation, skill acquisition, capability expansion, behavioural self-repair and autonomous goal execution. In one run SEON proposed a fix to its own repository that was reviewed and merged.
- **M3.5 (in progress):** conversational permissions, a live activity view, concurrent objectives and web research. Not complete.

## Known limitations

- Goal plans are limited to six linear steps, without parallel branches.
- Behavioural self-repair still needs a human-supplied reproduction.
- No objective has yet been self-initiated; all evidence runs were prepared by a test harness.
- Read-only connectors for personal accounts were tested with fixtures; only the GitHub connector was validated against the real service.
- Windows-first. Process limits on Linux and macOS are still being researched.

## Why it matters for my work

SEON is where I study how to give an AI system real capabilities without giving it authority: approval gates, audit trails, confinement and verification. These are the same questions any team faces when it puts language models into production software.

<small>SEON is an independent research project and is not affiliated with SEON Technologies or any other company using that name.</small>
