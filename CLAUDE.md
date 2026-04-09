# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Browser-based games collection. Each game is a single, self-contained HTML file with inline CSS and JavaScript — no build tools, no frameworks, no external dependencies (except Google Fonts via CDN).

## Architecture

- **Rendering**: Vanilla Canvas 2D API with procedural drawing (no sprite sheets or external assets)
- **Visual style**: Neon retro aesthetic — dark background (#0a0a12), neon glow effects via `shadowBlur`/`shadowColor`, Orbitron + Rajdhani fonts, particle systems, scanline overlays
- **Audio**: Procedural via Web Audio API oscillators (no audio files)
- **State management**: Simple string/enum state machines with switch-based update/render per state

## Games

- `tictactoe.html` — Tic Tac Toe with 2-player and AI (minimax) modes, neon SVG animations
- `shooter.html` — Top-down shooter with 3 enemy types, level progression, particle system, screen shake, procedural audio

## Development

No build step. Open any `.html` file directly in a browser to run:
```
open <game>.html
```

## Git Workflow

Commit and push every meaningful change immediately. Clean, descriptive commit messages. Always push to origin so there's a full history for rollback.

## Conventions

- One game per HTML file — all HTML, CSS, and JS inline
- Consistent neon color palette across games (cyan #00f0ff, pink #ff2d6a, purple #7850ff, yellow #ffe64d)
- No external asset files — everything drawn procedurally or generated at runtime
