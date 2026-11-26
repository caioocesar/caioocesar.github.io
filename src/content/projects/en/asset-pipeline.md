---
title: AssetPipeline
order: 4
status: in-development
statusNote: Private tooling in active development for two game projects. Some stages are production-tested; others are experimental. No outputs are shown because they belong to unreleased games.
tagline: A provenance-first pipeline that generates, processes, validates and delivers game assets into Unreal Engine and Unity — with licence checks that block anything that cannot ship.
summary: AssetPipeline turns a typed asset request into an engine-ready asset. It generates candidates with local or cloud AI models, processes them in headless Blender, validates them against technical budgets and licence and provenance rules, holds them for human review, and exports them into Unreal Engine 5.8 or Unity 6.3. Every step writes a hashed run manifest — models, workflow, seeds, inputs and outputs — so any asset can be traced back to how it was made.
description: AssetPipeline, a private Python pipeline that generates, processes in Blender, validates and delivers game assets to Unreal Engine and Unity, with provenance and licence gates.
role: Sole developer — architecture, implementation and tooling.
period: Sep 2026 – present
source: Private repository.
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
  - value: ~3,100
    label: test functions (last full regression run — 2,685 passed)
  - value: '665'
    label: recorded pipeline runs, 629 successful
  - value: 28 / 28
    label: local image-to-3D benchmark runs, 4 generators, 0 failures
  - value: '2'
    label: engines integrated — Unreal and Unity
features:
  - name: Text-to-image, local
    detail: FLUX.1 [schnell] in ComfyUI. Generates N candidates with recorded seeds; every model file is pinned by SHA-256. A person picks the candidate.
    state: available
  - name: Consistent characters from references
    detail: Generation from up to three reference images, validated in live runs.
    state: available
  - name: Cloud image generation and editing
    detail: Opt-in cloud provider with a live price check before each call, a spending cap and duplicate-request blocking.
    state: available
  - name: Image-to-3D, local
    detail: SF3D tested live on a 16 GB consumer GPU; TRELLIS.2 produces usable geometry but texture colour fails on flat-coloured inputs; TripoSR is a pipeline proof only.
    state: experimental
  - name: Image-to-3D, cloud
    detail: Three commercial generators benchmarked side by side. None is cleared for shipping yet.
    state: experimental
  - name: Headless Blender processing
    detail: Mesh canonicalisation (axis, pivot, scale), cleanup, automatic UVs, polygon budgets, LOD chains, collision, retopology and texture baking, automatic rigs for several body types, FBX export and review renders.
    state: available
  - name: Validation gates
    detail: Mesh and texture budgets, naming rules, licence and provenance checks, identity-reference checks, detection of unwanted markings, and 3D metrics such as non-manifold edges and silhouette overlap with the input image.
    state: available
  - name: Unreal Engine integration
    detail: FBX import through editor scripts and an engine-validate command that imports into an isolated staging project, measures and renders the asset, and returns a verdict against its budget. Production content delivery has not been exercised yet.
    state: available
  - name: Unity integration
    detail: 2D assets delivered live into a Unity project; 3D bundles import natively. Delivery of textured production props waits on a human-finished asset.
    state: available
  - name: AI visual review (VLM)
    detail: Images and video frames are sent to vision-language models as a second reader. It never approves anything on its own — agreement with ground truth was too low to trust.
    state: experimental
  - name: Procedural VFX authoring
    detail: Engine-neutral effect recipes exported to Unreal Niagara and to Unity. The Unity side is checked offline only.
    state: experimental
  - name: LoRA training and extra conditioning paths
    detail: Deferred to v2.
    state: planned
architecture:
  caption: Asset lifecycle. Failed validation sends the asset back to generation or processing; every stage writes to the provenance store.
  layers:
    - name: Request
      nodes:
        - label: Typed YAML request
          detail: project and style profiles, validated with Pydantic
    - name: Generate
      nodes:
        - label: Local providers
          detail: ComfyUI / FLUX, SF3D, TRELLIS
        - label: Cloud providers
          detail: opt-in, price-checked, capped
    - name: Select & process
      nodes:
        - label: Candidate selection
          detail: human pick or auto-score
        - label: Headless Blender
          detail: cleanup, budget, LOD, UV, rig, bake
    - name: Validate & review
      nodes:
        - label: Validation gates
          detail: technical, licence, provenance
        - label: Human review
          detail: approval before export
    - name: Deliver
      nodes:
        - label: Unreal exporter
          detail: FBX + staging-project validation
        - label: Unity exporter
          detail: 2D and 3D bundles
    - name: Observe
      nodes:
        - label: Provenance store
          detail: hashed manifests, run logs
        - label: API & dashboard
          detail: job queue, GPU and VRAM monitoring
updated: 2026-11-26
---

## Why provenance comes first

Generative models make it cheap to produce an asset and expensive to prove you are allowed to ship it. AssetPipeline treats that as a first-class constraint. Each model is recorded with its licence, every file is hashed, and every run writes a manifest of what produced what. **An asset made with a model whose licence is unknown or non-commercial cannot be exported to a game.** Several popular image-to-3D models were deliberately left out for licensing reasons.

## How it runs

- **Local-first.** Everything runs on a single 16 GB GPU, one job at a time, with a guard that pauses work when disk space runs low. Cloud calls are opt-in, checked against a live price and capped.
- **One CLI, one lifecycle.** A single command-line tool covers generation, selection, processing, validation, review, export, batch runs and benchmarks, driven by a typed state machine and backed by JSON Schemas.
- **Engines as the final judge.** Instead of trusting a file format, the Unreal path imports the asset into an isolated staging project, measures it and renders it before giving a verdict.

## Honest limitations

- No cloud-generated 3D output is licence-cleared for shipping yet.
- Production delivery into Unreal has not been exercised; the Unity path is waiting for a human-finished textured asset.
- AI visual review stays advisory only — measured agreement with ground truth was too low to let it approve anything.
- There is no CI yet, and the full regression suite is not re-run at every milestone.

## Why no gallery

The outputs belong to two unreleased games, and some were made from third-party inputs. Instead of showing assets I can't clear for publication, this page describes the pipeline with a diagram.
