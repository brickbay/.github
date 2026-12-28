# Brickbay

Brickbay is building a composable library of small software components—bricks—for developers and AI agents. The goal is to assemble software from reusable, well-defined pieces instead of rewriting the same mechanics in every project.

## How bricks fit together

A brick owns one small seam behind a public API, with a manifest, a README, and tests. Universal bricks contain pure, platform-independent logic; platform bricks connect that logic to a specific engine, runtime, framework, service, or other platform. Ports describe the boundaries between them, while the application supplies the wiring and its own domain data and policy.

## What we value

Bricks should be explicit about their capabilities and failure modes, testable, and small enough to understand and replace. Universal bricks avoid hidden environment access and dependencies on other bricks. Shared conformance vectors help keep the same brick's meaning consistent across languages.

The vision spans languages and software types, from web and command-line tools to games, data, and AI. The library grows on demand from real consumers, rather than speculative components. Kits bring bricks and ports together for common software shapes.

Explore the repositories to see the bricks and tools available today. The broader universal library and its cross-language workflow are evolving.

## Explore

[![Website](https://img.shields.io/badge/brickbay.dev-visit-f5a623?style=flat-square)](https://brickbay.dev) [![Repositories](https://img.shields.io/badge/Explore-repositories-f5a623?style=flat-square)](https://github.com/orgs/brickbay/repositories) [![Issues](https://img.shields.io/badge/Find-issues-555?style=flat-square)](https://github.com/issues?q=is%3Aissue+org%3Abrickbay)

**Foundations:** [bricks-spec](https://github.com/brickbay/bricks-spec) · [bricks-registry](https://github.com/brickbay/bricks-registry)

**Libraries:** [bricks-go](https://github.com/brickbay/bricks-go) · [bricks-js](https://github.com/brickbay/bricks-js) · [bricks-ui](https://github.com/brickbay/bricks-ui)

**Platforms:** [bricks-html](https://github.com/brickbay/bricks-html) · [bricks-css](https://github.com/brickbay/bricks-css) · [bricks-react](https://github.com/brickbay/bricks-react) · [bricks-unity](https://github.com/brickbay/bricks-unity)

## Contributing

Explore a repository's README and issues, then share ideas, report problems, or propose improvements with a pull request. Each repository's Contributors page credits the people who have contributed to it.
