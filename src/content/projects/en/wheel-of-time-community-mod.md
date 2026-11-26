---
title: Wheel of Time Community Mod
order: 5
status: in-development
statusNote: Unofficial and experimental. Measured on one machine, no release or installer yet. Nothing here is affiliated with or endorsed by the game's rights holders, and the repository contains no game content.
tagline: An unofficial, public engineering project that modernizes a 1999 Unreal Engine 1 game with a new Direct3D 11 renderer, a co-op mode and the tooling to build and verify them.
summary: The 1999 game ships a closed-source engine, a renderer that caps textures at 256 x 256 and paletted 8-bit art. This project asks how far it can be modernized without modifying its executables or redistributing any of its content. A custom Direct3D 11 render device is loaded by the unmodified game, an UnrealScript package adds a four-player co-op mode purely by subclassing the game's own classes, and Python tools build, verify and test everything in an isolated copy of the user's own installation.
description: Unofficial open-source modernization of a 1999 Unreal Engine 1 game - a Direct3D 11 render device in C++, a co-op mode in UnrealScript and Python tooling. In development; no game content included.
role: Sole developer — architecture, renderer, mod, tooling. Built with AI coding assistants under my direction; every result is recorded only after it was executed.
period: Oct 2026 – present
source: Public repository (MIT; zlib for the files derived from an open-source renderer).
stack:
  - C++ (MSVC, x86)
  - Direct3D 11 / HLSL
  - UnrealScript (Unreal Engine 1)
  - Python
  - NumPy / Pillow
  - GitHub Actions
links:
  - label: Source on GitHub
    href: https://github.com/caioocesar/wot-community-mod
  - label: Architecture
    href: https://github.com/caioocesar/wot-community-mod/blob/main/docs/architecture.md
  - label: Known limitations
    href: https://github.com/caioocesar/wot-community-mod/blob/main/docs/limitations.md
metrics:
  - value: 2048²
    label: texture size drawn at full resolution. The original renderer caps its texture pools at 256²
  - value: '140'
    label: unit tests, run in CI together with a guard that rejects game files
  - value: '77'
    label: written architecture decision records
  - value: '0'
    label: game files in the repository — enforced by a pre-commit and CI guard
features:
  - name: Direct3D 11 render device
    detail: Loaded by the unmodified game in place of the original renderer. Matches the original on fixed cameras (mean absolute error 2.9 and 3.8) and was stable across 66 multiplayer client runs on one PC.
    state: experimental
  - name: High-resolution and true-colour textures
    detail: A side channel replaces paletted textures with RGBA images, loaded on a worker thread and cached as BC7/BC5/BC4 DDS. Verified with test textures; no production art is shipped or claimed.
    state: experimental
  - name: Lighting and effects
    detail: Per-pixel spell lights with shadow maps, ambient occlusion, glow, screen-space distortion, ray-marched flames and GPU ribbons, each behind a switch and a measured cost. Visual quality is still awaiting review.
    state: experimental
  - name: Cooperative Survival mode
    detail: 73 UnrealScript classes — a server-authoritative wave director, replicated state, a graphical HUD and mouse-driven menus. Verified with up to four clients on loopback only.
    state: experimental
  - name: Read-only inspection tools and repository guard
    detail: A package reader that opens game files read-only and reduces them to identifiers, plus a guard that refuses game content in Git. Covered by unit tests on synthetic fixtures.
    state: available
  - name: Working-copy build and test harness
    detail: Verifies a copy of the install file by file, compiles the mod with the game's own compiler and drives a server plus several clients on an invisible desktop, collecting evidence.
    state: experimental
  - name: LAN and internet play
    detail: Never tested. The evidence is loopback only.
    state: planned
  - name: Player installer and releases
    detail: None yet. The supported flow is a developer working copy.
    state: planned
architecture:
  caption: How the pieces fit. The original game is never modified; everything is additive and built in a verified copy.
  layers:
    - name: The user's game
      nodes:
        - label: Original executables
          detail: never modified, never redistributed
        - label: Original packages
          detail: subclassed, never edited
    - name: The mod
      nodes:
        - label: Render device
          detail: C++ / Direct3D 11, loaded by class name
        - label: Co-op game mode
          detail: UnrealScript, server-authoritative
    - name: Tooling
      nodes:
        - label: Working-copy harness
          detail: copy, verify, compile, profile, multiplayer runs
        - label: Inspection and guard
          detail: read-only package and PE reading
    - name: Verification
      nodes:
        - label: 140 unit tests
          detail: synthetic fixtures, offline shader compile
        - label: CI
          detail: tests, static analysis, secret and path scan
  note: The renderer reads effect state from the game's objects through the engine's reflection. No render data crosses the network.
updated: 2026-11-26
---

## Why this is an interesting engineering problem

There is no engine source for this game and no documentation for the changes its developers made to Unreal Engine 1. A renderer written for the stock engine does not load: its object layout differs from the one it was written against. The work is mostly measurement, then making the assumptions it produced impossible to break silently.

## Problems solved, with the evidence

- **The 256 x 256 texture cap.** I traced it to a compile-time constant that sizes the original driver's texture pools, which is why no Direct3D wrapper lifts it. Patching the driver would be fragile and not redistributable, so the fix is a new render device that receives full-resolution textures.
- **An engine ABI that differs from the public one.** The game's base object class has seven extra virtual functions, its render device is 16 bytes larger, and its configuration booleans use different bit masks. These are measured, encoded in the build, and checked at start-up. Epic's headers are never redistributed: the build copies them from the user's own clone and patches them in a folder outside the repository.
- **A bug hidden by an assumption.** Turning a feature off was documented as restoring the original path, but the engine's bit masks meant it never did. Found while measuring, fixed, and verified.
- **Lighting that changed with the camera.** Two causes in the renderer, stale per-scene-node constants and half-float depth. The same surfaces measured 0.739 against 0.992 in the same lighting; after the fix, every pose stayed within 0.984 to 1.012.
- **Load stalls.** Decoding textures on the render thread cost 349 ms. A worker thread plus baked DDS caches brought the load to 5 to 6 ms with no frame above the capture frame.

## Boundaries

The project never modifies or redistributes the game. It contains no executables, packages, maps, textures, sounds, scripts or screenshots of it. Before publication I compared all 103 UnrealScript files with the game's own embedded script locally and found only short idiomatic fragments, such as a loop over the pawn list. That is supporting evidence, not legal advice, and the repository says so.

## Honest limitations

- Everything was measured on one Windows 11 PC with one GPU and one game edition.
- Multiplayer evidence is loopback only. LAN and internet play are untested.
- Borderless fullscreen was verified only on an invisible desktop.
- The visual results are still awaiting my review. No retextured or AI-assisted art was accepted, so none is published.
- Optional effect data from my separate private pipeline is not published while its licensing review is open.

## Why no gallery

Screenshots of the game contain third-party copyrighted content, and I have not cleared them for redistribution. The architecture diagram above is my own. The repository documents every measurement instead.

## How it was built

I directed the work and AI coding assistants wrote much of the code. The rule for the project is that a result is recorded only after the code was executed and the outcome observed, and unverified claims stay labelled as such.
