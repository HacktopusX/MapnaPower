# Graph Report - Mapna  (2026-06-10)

## Corpus Check
- 95 files · ~18,327 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 465 nodes · 603 edges · 28 communities (24 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4e82a431`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Community 26|Community 26]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 14 edges
2. `cn()` - 12 edges
3. `scripts` - 11 edges
4. `scripts` - 9 edges
5. `ScrollReveal()` - 8 edges
6. `compilerOptions` - 6 edges
7. `scripts` - 6 edges
8. `StickyNav()` - 6 edges
9. `getUmamiStats()` - 5 edges
10. `SiteFooter()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `HomePage()` --calls--> `getHomePage()`  [EXTRACTED]
  apps/web/src/app/page.tsx → apps/web/src/lib/payload.ts
- `MapnaDashboard()` --calls--> `formatUmamiChange()`  [EXTRACTED]
  apps/admin/src/components/admin/MapnaDashboard.tsx → apps/admin/src/lib/umami.ts
- `MapnaDashboard()` --calls--> `getUmamiDashboardUrl()`  [EXTRACTED]
  apps/admin/src/components/admin/MapnaDashboard.tsx → apps/admin/src/lib/umami.ts
- `MapnaDashboard()` --calls--> `getUmamiStats()`  [EXTRACTED]
  apps/admin/src/components/admin/MapnaDashboard.tsx → apps/admin/src/lib/umami.ts
- `StickyNav()` --calls--> `useLocale()`  [EXTRACTED]
  apps/web/src/components/StickyNav.tsx → apps/web/src/providers/LocaleProvider.tsx

## Import Cycles
- None detected.

## Communities (28 total, 4 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.09
Nodes (27): ArrowLink(), ArrowLinkProps, DEFAULT_TILES, ExploreGrid(), ExploreGridProps, Eyebrow(), EyebrowProps, DEFAULT_FIELDS (+19 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (19): ExploreGridBlock, FieldsOfActivityBlock, HeroBlock, pageBlocks, LeadershipQuoteBlock, NewsSliderBlock, StatsBlock, Media (+11 more)

### Community 2 - "Community 2"
Cohesion: 0.06
Nodes (34): Auth, CollectionsWidget, Config, ExploreGridBlock, ExploreGridBlockSelect, FieldsOfActivityBlock, FieldsOfActivityBlockSelect, GeneratedTypes (+26 more)

### Community 3 - "Community 3"
Cohesion: 0.06
Nodes (32): dependencies, cross-env, graphql, next, payload, @payloadcms/db-sqlite, @payloadcms/next, @payloadcms/richtext-lexical (+24 more)

### Community 4 - "Community 4"
Cohesion: 0.09
Nodes (21): inter, metadata, montserrat, vazirmatn, MegaMenuPanel(), MegaMenuPanelProps, StickyNav(), UmamiAnalytics() (+13 more)

### Community 5 - "Community 5"
Cohesion: 0.10
Nodes (16): AwardsGallerySection(), AwardsIntroSection(), metadata, ScrollToTop(), BUSINESS_LINKS, COMPANY_LINKS, SiteFooter(), SOCIAL_ICONS (+8 more)

### Community 6 - "Community 6"
Cohesion: 0.08
Nodes (5): importMap, FUTURE_LINKS, Args, Args, Args

### Community 7 - "Community 7"
Cohesion: 0.07
Nodes (26): dependencies, @mapna/ui, next, @payloadcms/live-preview-react, react, react-dom, devDependencies, autoprefixer (+18 more)

### Community 8 - "Community 8"
Cohesion: 0.13
Nodes (18): HomePage(), RefreshRouteOnSave(), RenderBlocks(), RenderBlocksProps, StaticHomeFallback(), DEFAULT_STATS, formatNumber(), StatCounter() (+10 more)

### Community 9 - "Community 9"
Cohesion: 0.16
Nodes (11): AboutHero(), AboutHistorySection(), AboutHonorsSection(), AboutIntroSection(), AboutPioneerSection(), metadata, ABOUT_HERO, ABOUT_HISTORY (+3 more)

### Community 10 - "Community 10"
Cohesion: 0.10
Nodes (20): dependencies, clsx, tailwind-merge, devDependencies, @mapna/config, react, tailwindcss, @types/react (+12 more)

### Community 11 - "Community 11"
Cohesion: 0.11
Nodes (18): devDependencies, turbo, typescript, cache, dependsOn, outputs, cache, persistent (+10 more)

### Community 12 - "Community 12"
Cohesion: 0.12
Nodes (16): engines, node, name, packageManager, private, scripts, build, clean (+8 more)

### Community 13 - "Community 13"
Cohesion: 0.12
Nodes (15): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+7 more)

### Community 14 - "Community 14"
Cohesion: 0.22
Nodes (13): DashboardWidget, MapnaDashboard(), QUICK_ACTIONS, RECENT, STATIC_WIDGETS, formatCompact(), formatUmamiChange(), getAuthToken() (+5 more)

### Community 15 - "Community 15"
Cohesion: 0.17
Nodes (11): compilerOptions, jsx, lib, paths, plugins, target, exclude, extends (+3 more)

### Community 16 - "Community 16"
Cohesion: 0.25
Nodes (7): devDependencies, tailwindcss, exports, ./tailwind, name, private, version

### Community 17 - "Community 17"
Cohesion: 0.25
Nodes (7): compilerOptions, declaration, declarationMap, jsx, exclude, extends, include

### Community 18 - "Community 18"
Cohesion: 0.25
Nodes (7): compilerOptions, paths, plugins, exclude, extends, include, @/*

### Community 19 - "Community 19"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 20 - "Community 20"
Cohesion: 0.50
Nodes (3): adminRoot, __filename, nextConfig

## Knowledge Gaps
- **229 isolated node(s):** `__filename`, `adminRoot`, `nextConfig`, `name`, `version` (+224 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `StickyNav()` connect `Community 4` to `Community 8`, `Community 9`, `Community 5`?**
  _High betweenness centrality (0.005) - this node is a cross-community bridge._
- **Why does `SiteFooter()` connect `Community 5` to `Community 8`, `Community 9`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **What connects `__filename`, `adminRoot`, `nextConfig` to the rest of the system?**
  _229 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.09407665505226481 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.07051282051282051 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._