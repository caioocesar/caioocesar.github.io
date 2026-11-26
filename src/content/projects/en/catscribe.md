---
title: CatScribe Translate
order: 1
status: public-beta
statusNote: The desktop app is a free public beta. CatScribe Cloud (accounts, credits, server-side jobs) is in private QA and not open to the public.
tagline: An offline-first translation workspace for books, documents, subtitles and comics, with local engines and optional AI refinement.
summary: CatScribe Translate is a desktop CAT (computer-assisted translation) workspace. It imports whole EPUB, DOCX, PDF and subtitle files, translates them with local engines, keeps terminology consistent with glossaries and translation memory, and exports the result with the original structure intact. Local and cloud language models can be added for a refinement pass, guarded so they cannot silently break the text.
description: Case study of CatScribe Translate, an offline-first desktop translation workspace for books, documents and subtitles, built with Tauri, React, Node and Python.
role: Creator and sole developer — product, architecture, implementation and release engineering.
period: Nov 2025 – present
source: Private repository. An early public prototype is linked below.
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
  - label: Early prototype (GitHub)
    href: https://github.com/caioocesar/catscribe-translate-prototype
metrics:
  - value: 3,500+
    label: commits since Nov 2025
  - value: ~950
    label: test files across the monorepo
  - value: '3'
    label: runtimes in one desktop app — Rust, Node, Python
  - value: '6'
    label: interface languages
features:
  - name: Document translation — EPUB, DOCX, PDF
    detail: Whole files are split into segments, translated in chunks and exported in the original format with its structure preserved. Jobs up to 15,000 segments.
    state: beta
  - name: Subtitle translation — SRT, VTT, ASS
    detail: Timing is kept, reading speed (characters per second) is checked, and a timeline editor allows manual adjustment.
    state: beta
  - name: Offline machine translation
    detail: Local engines (Argos/OPUS-MT by default, MarianMT, NLLB, LibreTranslate) run on the user's machine without sending text anywhere.
    state: beta
  - name: Local language models
    detail: Ollama and LM Studio integration with model recommendations based on the detected hardware.
    state: beta
  - name: Optional cloud providers
    detail: Adapters for OpenAI, Anthropic, Gemini, DeepL and Google, used only when the user configures them.
    state: beta
  - name: Glossaries and translation memory
    detail: Glossary groups with CSV import/export, terms shielded from the engine and restored after translation, plus translation memory.
    state: beta
  - name: Quality scoring
    detail: BLEU on every job; COMET as an optional local worker.
    state: beta
  - name: OCR for scanned PDFs
    detail: Tesseract-based text extraction before translation.
    state: beta
  - name: Comic and manga translation
    detail: Text detection with PaddleOCR, text removal on plain backgrounds, re-lettering and export. Behind a developer flag in the desktop beta.
    state: experimental
  - name: OCR of subtitles burned into video
    detail: Extract hard-coded subtitles from video frames for translation.
    state: experimental
  - name: CatScribe Cloud
    detail: Web app with accounts, a signed credit ledger and a database-backed job queue (leasing, retries, dead-letter) running GPU jobs. Private QA only; sign-up is closed.
    state: in-progress
  - name: Mobile apps and macOS download
    detail: Listed on the website as coming later.
    state: planned
architecture:
  caption: High-level architecture of the desktop app and the optional cloud service.
  note: CatScribe Cloud is in private QA. The desktop app works fully offline without it.
  layers:
    - name: Interface
      nodes:
        - label: React app
          detail: Vite, Tailwind, Radix, Tiptap, i18next — shared by desktop and web
    - name: Desktop shell
      nodes:
        - label: Tauri 2 (Rust)
          detail: native commands, process supervision, local SQLite
    - name: Local services
      nodes:
        - label: Node backend
          detail: loopback-only API, file parsing and export, job pipeline
        - label: Glossary & memory
          detail: term shielding and restore, translation memory
    - name: Engines
      nodes:
        - label: Python MT engine
          detail: Argos / ONNX / CTranslate2
        - label: Quality worker
          detail: COMET scoring
        - label: Vision worker
          detail: PaddleOCR, Tesseract, OpenCV
        - label: Model providers
          detail: Ollama, LM Studio, optional cloud APIs
    - name: Cloud (private QA)
      nodes:
        - label: API on Cloudflare Workers
          detail: auth, D1 job queue, credit ledger
        - label: GPU workers
          detail: serverless document and OCR jobs
gallery:
  - src: ../../../assets/catscribe/file_translation.png
    alt: CatScribe file translation screen in dark mode, with a drop zone for EPUB, DOCX and PDF files, an estimated hardware load bar, and selectors for provider (Argos, local), source and target language, translation profile and output format.
    caption: File translation — local Argos engine, English to Brazilian Portuguese, with a hardware load estimate before the job starts.
  - src: ../../../assets/catscribe/models.png
    alt: CatScribe models screen showing the detected hardware profile (RAM, GPU, disk usage) and a list of recommended local language models with download buttons.
    caption: Models — hardware detection and recommended local LLMs, 100% offline.
  - src: ../../../assets/catscribe/visual-editor.png
    alt: CatScribe visual translation editor in Portuguese, showing a synthetic comic page whose speech balloons were detected, cleaned and re-lettered in Portuguese, with a list of detected text regions on the right.
    caption: Visual translation (experimental) on a synthetic test page — detected balloons, re-lettered in Portuguese.
  - src: ../../../assets/catscribe/workspace-home-pt.png
    alt: CatScribe workspace home in light theme with the interface in Portuguese, showing shortcuts to quick, file and subtitle translation, glossaries, providers and past translations.
    caption: Workspace home in light theme, with the interface in Brazilian Portuguese.
updated: 2026-11-26
---

## The problem

Translating a book or any long document with chat tools or paste-in machine translation breaks down quickly. Paste limits force the text into pieces, names and terms drift between chapters, the formatting is lost, and the whole manuscript ends up on a third-party server. Subtitles add timing and line-length rules; comics add text drawn into the artwork.

## The approach

CatScribe treats translation as a document workflow, not a chat. A file is imported whole, split into segments, translated by a local engine, optionally refined by a language model, reviewed segment by segment and exported back into the original format. Glossaries keep terminology stable across hundreds of pages, and translation memory reuses earlier decisions.

The default path is **offline**: the machine translation engines and the optional LLMs run on the user's own hardware. Cloud providers are opt-in, configured by the user, and never required.

## Technical challenges

### Keeping glossary terms intact through machine translation

Glossary terms are replaced by placeholder tokens before translation and restored afterwards. Some engines occasionally looped on a token, and the restore step glued the term into strings like `termterm…` that e-book readers cannot wrap. I traced it through a root-cause analysis and fixed it at two levels: repeated tokens are collapsed, and terms are restored with correct spacing at word boundaries. Both have regression tests. A related fix stopped the engine from destroying placeholders and re-splitting paragraphs mid-sentence.

### Guarding LLM refinement

A language model can improve fluency, but it can also drop a number, invent a tag or merge two subtitle cues. Every refined segment goes through a deterministic guard: if a placeholder, tag, URL, number or glossary term was lost or invented, or the segment count changed, the refinement is rejected and the original translation is kept. A later fix extended it to catch prompt delimiters that the model had *translated* and leaked into subtitle text.

### One contract for translation modes

Fast, balanced and maximum-quality modes are defined in a single versioned contract with explicit flags, so behaviour never depends on a localized UI label.

### Sentence splitting that doesn't lose text

Statistical splitters dropped sentences or cut after abbreviations such as “Mr.” and “U.S.”. A rule-based splitter reached zero omissions in both directions on a test set of about 1,800 segments.

### Three runtimes, one installable app

The desktop app ships a Rust shell, a Node service and Python engines together. That meant process supervision, an offline Python wheelhouse, separate release channels for direct download and the Microsoft Store, third-party licence notices, and smoke tests that run against the packaged app on isolated data.

### Choosing engines with measurements

Engines were compared on the FLORES-200 benchmark (English ↔ Portuguese) with chrF++ and BLEU, including CPU and GPU throughput, before defaults were chosen.

## Current state

- **Desktop:** free public beta for Windows and Linux, downloadable from the website. macOS builds exist but are not distributed.
- **CatScribe Cloud:** a separate web product with accounts and server-side GPU jobs. It runs on a staging environment in private QA with sign-up closed. It is not publicly available and has no published pricing.
- **Comics and burned-in subtitle OCR** are experimental and are not presented to regular users yet.

## How it was built

I designed and built CatScribe alone, using AI coding agents as part of the workflow. Architecture, product decisions, review, testing strategy and releases are mine; about a third of the commits carry an AI co-author trailer.
