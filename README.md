# LLM Translator

LLM Translator is a WebExtension that provides instant translation of selected text using OpenAI's language models. Simply select text on any webpage, right-click, and get a streaming translation with optional cultural context.

Completely coded by [Claude Code](https://www.anthropic.com/claude-code).

## Features

- **Supports all languages**: Choose a target language or specify one yourself
- **Context Menu Translation**: Right-click selected text to translate instantly
- **Streaming Responses**: Real-time translation updates as the AI generates text
- **Additional Context**: Get cultural explanations for idioms, slang, and cultural references
- **Model Flexibility**: Support for current normal, mini and nano OpenAI models

## Setup

1. Install the extension from the releases section
2. Check the extension options and configure your OpenAI API key. Make sure the key has "read" access to the "models" and "write" access to the "completions" endpoints
3. Select a model from the dropdown
4. Select any text on a webpage, right-click, and choose "Translate via LLM"

## Development

```bash
npm install
npm run dev
```

`npm run dev:firefox` starts Firefox instead. `npm run check` runs type checks, Oxlint, the formatting check, the tests and `web-ext lint`.

## Release

Write the changes under `## Unreleased` in `CHANGES.md`, then run `npm run release -- <version>`. `npm run release -- --dry-run <version>` builds the packages into `output/` without committing anything.

The release packs a CRX (signed with `public.pem`, which must never be regenerated because the Chrome extension ID derives from it) and an unsigned XPI, writes `updates.xml` and `updates.json`, pushes the commit and tag and creates a GitHub release with both files. Installed copies update through these manifests.

## Privacy

- API keys are stored securely in Chrome's local storage
- Only selected text and necessary prompts are sent to OpenAI
- No tracking, analytics, or data collection
- Translation requests are made directly from your browser to OpenAI's API
