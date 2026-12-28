import { panel } from "./build/bricks-html/bricks/panel/panel.js";
import { pageIntro } from "./build/bricks-html/bricks/page-intro/page-intro.js";
import { sectionHeading } from "./build/bricks-html/bricks/section-heading/section-heading.js";
import { badge } from "./build/bricks-html/bricks/badge/badge.js";
import { list } from "./build/bricks-html/bricks/list/list.js";
import { divider } from "./build/bricks-html/bricks/divider/divider.js";
import { accordion } from "./build/bricks-html/bricks/accordion/accordion.js";
import { esc } from "./build/bricks-html/foundation/core/core.js";

export const NAV = [
  { id: "bricks", label: "Bricks" },
  { id: "tenants", label: "Tenants" },
  { id: "tokens", label: "Why bricks" },
  { id: "standardization", label: "Standards" },
];

const code = (text) => `<code>${esc(text)}</code>`;

export function linkButton({ label, href, variant = "default", size = "md", current = false }) {
  return `<a class="bb-button bb-button--${variant} bb-button--${size}" href="${esc(href)}"${
    current ? ' aria-current="page"' : ""
  }><span class="bb-button__label">${esc(label)}</span></a>`;
}

function card({ kicker, title, body, accent = false }) {
  const kickerHtml = kicker ? `<p class="site-card__kicker">${badge({ label: kicker, tone: "info" })}</p>` : "";
  return panel({
    className: `site-card${accent ? " site-card--accent" : ""}`,
    children: `${kickerHtml}<h3 class="site-card__title">${esc(title)}</h3>${body}`,
  });
}

function textParagraphs(...paragraphs) {
  return paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");
}

function figure({ src, alt, caption, width, height, className = "diagram" }) {
  return `<figure class="${className}"><img src="${esc(src)}" alt="${esc(alt)}" width="${width}" height="${height}" loading="lazy"><figcaption>${esc(caption)}</figcaption></figure>`;
}

function overviewPage() {
  const hero = `<div class="site-hero">
    <div>
      ${pageIntro({
        title: "Build software from bricks, not repeated prompts.",
        description:
          "Brickbay is a composable library of small, standardized components called bricks, for every language and software type. An AI agent or developer starts from the task, discovers bricks, wires them together in the app, and writes only the domain data. Every brick ships with a machine-readable manifest, a fixed README shape, and tests, so the same building blocks work for people and for models.",
        actions: [
          linkButton({ label: "Browse the registry", href: "https://registry.brickbay.dev", variant: "primary" }),
          linkButton({ label: "Read the spec", href: "https://github.com/brickbay/bricks-spec" }),
          linkButton({ label: "GitHub org", href: "https://github.com/orgs/brickbay/repositories" }),
        ].join(""),
      })}
      <div class="site-chip-row">
        ${badge({ label: "2 brick kinds" })}
        ${badge({ label: "1 manifest schema" })}
        ${badge({ label: "1 capability vocabulary" })}
        ${badge({ label: "cross-language conformance vectors" })}
      </div>
    </div>
    <aside class="site-hero__aside" aria-label="The build loop">
      ${panel({
        title: "The build loop",
        children: list({
          ordered: true,
          items: [
            "Start with the task. The agent describes the app, software type, language, and platform.",
            "Discover bricks. Search catalog.json and manifests by domain, ports, capabilities, and exports.",
            "Plan and add. bricks plan and bricks add resolve exact bricks, versions, ports, and conflicts.",
            "Compose. Construct bricks, inject ports and platform bricks, and pass app data and screens.",
          ],
        }),
      })}
    </aside>
  </div>`;

  const bricksSection = `<section class="site-section" id="bricks" aria-labelledby="bricks-heading">
    ${sectionHeading({
      title: "How a brick is meant to work",
      id: "bricks-heading",
      eyebrow: "bricks",
      description:
        "A brick is one small component behind one public API. A weather app is not one monolith: it is universal bricks brick-log and brick-auth, platform bricks brick-open-meteo and brick-ios, wired together by app-level wiring. Each brick does one job, declares what it needs, and stays easy to understand, test, and replace.",
    })}
    ${figure({
      src: "assets/bricks-assemble.gif",
      alt: "Animated diagram: universal bricks brick-log and brick-auth plus platform bricks brick-open-meteo and brick-ios fly into a weather app panel and are joined by app wiring.",
      caption:
        "A weather app is a collection of bricks, not one monolith: universal brick-log and brick-auth plus platform brick-open-meteo and brick-ios snap together under app-level wiring.",
      width: 640,
      height: 360,
      className: "diagram diagram-gif",
    })}
    <div class="grid grid-3">
      ${card({
        kicker: "platform: all",
        title: "Universal bricks",
        accent: true,
        body: textParagraphs(
          "Pure logic with all I/O behind injected ports. No OS, framework, engine, window, device, wall clock, locale, or environment access. The same brick has the same name and semantics in every language, with zero third-party runtime dependencies.",
        ),
      })}
      ${card({
        kicker: "platform: <id>",
        title: "Platform bricks",
        body: textParagraphs(
          "Each one wraps exactly one platform API: an OS, runtime, framework, database, cloud service, engine, or hardware SDK. It implements the ports that universal bricks require, and it never contains app logic.",
        ),
      })}
      ${card({
        kicker: "ports.requires / ports.implements",
        title: "Ports are the contract",
        body: textParagraphs(
          "A port is the interface a brick requires. A platform brick, or an in-memory universal brick, implements it. That is how the same pure logic runs against a real database, a browser API, a game engine, or a fake in tests.",
        ),
      })}
      ${card({
        kicker: "app-level",
        title: "Wiring is the app",
        body: textParagraphs(
          "The app supplies the wiring: constructing bricks, injecting platform bricks and ports, and passing domain data, screens, policy, pricing, and copy. Product shape never becomes a brick.",
        ),
      })}
      ${card({
        kicker: "brick.json + README + tests",
        title: "Small by contract",
        body: textParagraphs(
          `Every brick carries an honest manifest with ${code("when_to_use")}, ${code("not_for")}, ${code("exports")}, ${code("capabilities")}, and ${code("failure_modes")}, plus a fixed README template and passing native tests. Bricks never import another brick or an app.`,
        ),
      })}
      ${card({
        kicker: "catalog.json",
        title: "Catalog-driven discovery",
        body: textParagraphs(
          "Agents search the catalog and each brick's machine-readable manifest by domain, ports, capabilities, and exports. They discover the right bricks directly instead of crawling repositories or reading source first.",
        ),
      })}
    </div>
  </section>`;

  return hero + bricksSection;
}

function tenantsPage() {
  return `<section class="site-section" id="tenants" aria-labelledby="tenants-heading">
    ${sectionHeading({
      title: "Organizations and their tenants",
      id: "tenants-heading",
      eyebrow: "tenants",
      description:
        "Brickbay is shaped for software that serves organizations, and for the tenants inside them. A tenant is an organization or workspace with its own data boundary, identity, policy, plan, and presentation. Instead of each app inventing isolation and account mechanics from scratch, bricks give those mechanics one standard home.",
    })}
    <div class="grid grid-2">
      ${card({
        title: "Tenant context and scoping",
        body: textParagraphs(
          `The ${code("tenancy")} brick in ${code("core-config")} is a pure model for tenant context, key scoping, config layering, feature flags, and redaction. The current tenant enters through a port, so business logic stays deterministic and testable without a live account system.`,
        ),
      })}
      ${card({
        title: "Isolation at the platform edge",
        body: textParagraphs(
          "Universal bricks never reach for global state. Platform bricks enforce the boundary where it actually exists, in the database, cache, object store, or runtime. Tests can prove each query and key is scoped to the active tenant.",
        ),
      })}
      ${card({
        title: "Permissions, subscription, and audit",
        body: textParagraphs(
          `Identity bricks cover ${code("permissions")}, ${code("acl")}, ${code("capability")}, ${code("session")}, and an append-only ${code("audit")} log. The ${code("saas-backend")} stack includes ${code("tenancy")}, ${code("permissions")}, ${code("audit")}, ${code("subscription")}, ${code("feature-flag")}, ${code("http-api")}, and ${code("schedule")} for multi-tenant services.`,
        ),
      })}
      ${card({
        title: "One component set, per-tenant presentation",
        body: textParagraphs(
          `Shared UI bricks emit the same ${code(".bb-*")} classes, while semantic ${code("--bb-*")} tokens and skins let each organization carry its own theme defaults. Tenants differ by data, options, ports, and tokens, never by forking a brick.`,
        ),
      })}
    </div>
  </section>`;
}

function tokensPage() {
  const before = panel({
    className: "site-compare site-compare--bad",
    children: `<h3>Before bricks</h3>${figure({
      src: "assets/agent-before.gif",
      alt: "Animated code editor: an agent writes Swift networking, forecast parsing, caching, location, auth, UI, and tests by hand while token usage climbs to 148,920.",
      caption: "No shared contract: the agent writes Swift networking, parsing, caching, auth, UI, and tests by hand.",
      width: 640,
      height: 360,
      className: "agent-gif",
    })}${list({
      items: [
        "Scan the repo and framework docs to learn local conventions and find reusable code.",
        "Re-invent retry, backoff, validation, sessions, storage, and tenancy for each project.",
        "Copy boilerplate, then debug hidden behavior and edge cases by trial and error.",
        "Repeat the same work in another language with slightly different semantics.",
        "Spend context on long source files and large diffs; spend output tokens writing mechanics.",
        "Suffer drift between apps and subtle bugs that no shared test suite covers.",
      ],
    })}`,
  });

  const after = panel({
    className: "site-compare site-compare--good",
    children: `<h3>With bricks</h3>${figure({
      src: "assets/agent-after.gif",
      alt: "Animated code editor: an agent writes a short Swift weather app wiring file using brick-open-meteo, brick-log, brick-auth, and brick-ios while token usage stays modest at 4,260.",
      caption: "With bricks: the agent wires brick-open-meteo, brick-log, brick-auth, and brick-ios in Swift using modest tokens.",
      width: 640,
      height: 360,
      className: "agent-gif",
    })}${list({
      items: [
        "Query catalog.json and read machine-readable manifests to decide fit in a few tokens.",
        "bricks plan returns exact bricks, versions, exports, README paths, port providers, and conflicts.",
        "One obvious entry point plus stable exports means one README read, then import.",
        "Shared conformance vectors guarantee the same brick means the same thing across languages.",
        "Bricks carry tested error paths and failure modes, so the agent wires instead of guessing.",
        "Customization goes through options and ports; bricks stay unmodified vendor code with explicit upgrades.",
      ],
    })}`,
  });

  return `<section class="site-section" id="tokens" aria-labelledby="tokens-heading">
    ${sectionHeading({
      title: "Without bricks, AI burns tokens rediscovering the same mechanics",
      id: "tokens-heading",
      eyebrow: "why bricks",
      description:
        "An agent building software without a standard component library starts most tasks by reading a codebase, choosing an approach, and re-implementing the same mechanics. Most of its token budget goes to rediscovery and boilerplate rather than the domain problem.",
    })}
    <div class="split">${before}${after}</div>
  </section>`;
}

function standardsPage() {
  const cards = [
    {
      title: "One manifest schema",
      body: `Every ${code("brick.json")} validates against ${code("bricks-spec")}. Fields such as ${code("family")}, ${code("domains")}, ${code("ports")}, ${code("exports")}, ${code("when_to_use")}, ${code("not_for")}, ${code("capabilities")}, and ${code("failure_modes")} drive search, planning, and conformance without reading source.`,
    },
    {
      title: "One capability vocabulary",
      body: `${code("offline")}, ${code("network")}, ${code("durable")}, ${code("single-writer")}, and ${code("needs-admin")} have exact meanings. A false flag that is actually true is a conformance failure, so plans can detect conflicts before runtime.`,
    },
    {
      title: "Shared conformance vectors",
      body: `A universal brick uses the same name and semantics in every language, checked by the same JSON scenarios from ${code("bricks-spec")}. Agents and people learn one contract once instead of re-deriving per-language behavior.`,
    },
    {
      title: "One deterministic catalog",
      body: `${code("bricks-registry")} merges every manifest into a sorted ${code("catalog.json")} with no timestamps or commit SHAs. CI rebuilds it and fails on drift, while a static browser makes the same catalog searchable by humans.`,
    },
    {
      title: "One README shape, one entry point",
      body: `Purpose, When to use, Not for, Install, Quick start, API and exports, Behavior, Ports, Capabilities, Failure modes, Conformance vectors, Examples. Bricks expose a single ${code("create<Name>(options)")} style entry point with named collaborators and typed errors.`,
    },
    {
      title: "Explicit upgrades, no forks",
      body: "A lockfile pins versions, semver and deprecation rules live in the spec, and apps customize through options and ports. Bricks remain replaceable building blocks instead of code that gets copied once and drifts forever.",
    },
  ];

  const steps = `<ol class="site-steps">
    <li class="site-step"><span class="site-step__num">01</span><b>Classify</b><span>Map the request to software type, shape, language, and platform.</span></li>
    <li class="site-step"><span class="site-step__num">02</span><b>Plan</b><span>Discover bricks and resolve ports, versions, and checks from the catalog.</span></li>
    <li class="site-step"><span class="site-step__num">03</span><b>Compose</b><span>Wire bricks together and add only domain data and screens.</span></li>
    <li class="site-step"><span class="site-step__num">04</span><b>Build</b><span>Run the app and its tests against the chosen bricks.</span></li>
  </ol>`;

  const manifestFields = accordion({
    id: "manifest-fields",
    multiple: true,
    items: [
      {
        id: "placement",
        label: "Placement: family and domains",
        content: `<p>Where the brick belongs in the library and which domains and tasks it serves, so catalog search matches by intent before source is read.</p>`,
      },
      {
        id: "ports",
        label: "Ports: requires and implements",
        content: `<p>The interfaces a universal brick needs and the ones a platform brick satisfies, letting plans resolve providers and conflicts ahead of runtime.</p>`,
      },
      {
        id: "exports",
        label: "Exports: stable public entry points",
        content: `<p>The exact functions and types consumers may call, so agents import directly instead of scanning repository internals.</p>`,
      },
      {
        id: "use",
        label: "when_to_use and not_for",
        content: `<p>Honest guidance for choosing between overlapping bricks, kept short enough to fit in a planning prompt.</p>`,
      },
      {
        id: "capabilities",
        label: "Capabilities",
        content: `<p>A single vocabulary describing offline use, network access, durability, single-writer scope, and admin requirements.</p>`,
      },
      {
        id: "failures",
        label: "Failure modes",
        content: `<p>Documented error paths and typed errors, so callers handle failures intentionally instead of discovering them in production.</p>`,
      },
    ],
  });

  return `<section class="site-section" id="standardization" aria-labelledby="standards-heading">
    ${sectionHeading({
      title: "Standardization is what makes bricks cheap to use",
      id: "standards-heading",
      eyebrow: "standards",
      description:
        "A shared spec turns components into something agents can reason about mechanically, before a single line of implementation is read. Brickbay keeps one vocabulary across repositories, languages, and platforms.",
    })}
    ${figure({
      src: "assets/diagram-standardization.svg",
      alt: "Diagram: an agent or developer reads brick.json and catalog.json, runs bricks plan, and builds with native tests and conformance checks, all backed by one bricks-spec contract.",
      caption: "One spec turns every brick into a searchable, plannable, verifiable contract before source is read.",
      width: 760,
      height: 340,
    })}
    <div class="grid grid-3">
      ${cards.map((entry) => card({ title: entry.title, body: textParagraphs(entry.body) })).join("")}
    </div>
    ${steps}
    <div class="site-stack" style="margin-top: 28px">
      ${sectionHeading({
        title: "What brick.json declares",
        level: 3,
        description: "The manifest is the contract agents read before source: expand a field group to see what it carries.",
      })}
      ${manifestFields}
    </div>
  </section>`;
}

export function renderPage() {
  return overviewPage() + tenantsPage() + tokensPage() + standardsPage();
}

const BRICK_GLYPH = `<svg class="site-brick-glyph" width="18" height="13" viewBox="0 0 20 14" aria-hidden="true"><rect class="site-brick-glyph__stud" x="3.5" y="1" width="5" height="3.6" rx="1"/><rect class="site-brick-glyph__stud" x="11.5" y="1" width="5" height="3.6" rx="1"/><rect class="site-brick-glyph__body" x="0.6" y="3.6" width="18.8" height="9.8" rx="2"/></svg>`;

function brickChip(label, href) {
  return `<a class="site-brick-chip" href="${esc(href)}">${BRICK_GLYPH}${esc(label)}</a>`;
}

export function renderFooter() {
  return `<footer class="site-footer">
    ${divider()}
    <div class="site-footer__grid">
      <div class="site-footer__col">
        <h4>Brickbay</h4>
        <p>Brickbay builds small, standardized software components for people and AI agents.</p>
      </div>
      <div class="site-footer__col">
        <h4>Explore</h4>
        <ul class="site-footer__list">
          <li><a href="https://github.com/brickbay">GitHub org</a></li>
          <li><a href="https://registry.brickbay.dev">Registry</a></li>
          <li><a href="https://github.com/brickbay/bricks-spec">Spec</a></li>
        </ul>
      </div>
      <div class="site-footer__col">
        <h4>Bricks on this page</h4>
        <div class="site-brick-row">
          ${brickChip("bricks-js", "https://github.com/brickbay/bricks-js")}
          ${brickChip("bricks-css", "https://github.com/brickbay/bricks-css")}
          ${brickChip("bricks-html", "https://github.com/brickbay/bricks-html")}
        </div>
      </div>
    </div>
    <div class="site-footer__bottom">
      <span>brickbay.dev</span>
      <span>Hosted on GitHub Pages in the brickbay/.github repository</span>
    </div>
  </footer>`;
}
