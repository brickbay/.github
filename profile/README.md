# Brickbay

Brickbay is building a composable library of small software components—bricks—for developers and AI agents. The goal is to assemble software from reusable, well-defined pieces instead of rewriting the same mechanics in every project.

## How bricks fit together

A brick owns one small seam behind a public API, with a manifest, a README, and tests. Universal bricks contain pure, platform-independent logic; platform bricks connect that logic to a specific engine, runtime, framework, service, or other platform. Ports describe the boundaries between them, while the application supplies the wiring and its own domain data and policy.

## What we value

Bricks should be explicit about their capabilities and failure modes, testable, and small enough to understand and replace. Universal bricks avoid hidden environment access and dependencies on other bricks. Shared conformance vectors help keep the same brick's meaning consistent across languages.

The vision spans languages and software types, from web and command-line tools to games, data, and AI. The library grows on demand from real consumers, rather than speculative components. Kits bring bricks and ports together for common software shapes.

Explore the repositories to see the bricks and tools available today. The broader universal library and its cross-language workflow are evolving.
