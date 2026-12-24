---
name: prts-design-frontend
description: Build production-quality frontend interfaces using the PRTS Design visual language from MooncellWiki's Arknights web design system. Use when creating, redesigning, reviewing, or styling websites, dashboards, admin tools, content sites, data-heavy pages, or Vue/HTML interfaces that should deeply follow the PRTS Design system rather than merely imitate its dark-blue palette.
---

# PRTS Design Frontend Skill

## Mission

Create interfaces that **faithfully apply the complete PRTS Design visual grammar**, not generic "sci-fi", cyberpunk, neon dashboards, or a superficial dark-blue theme.

The design reference is the PRTS Design system:
- Main documentation: https://mooncellwiki.github.io/prts-design/
- Guide: https://mooncellwiki.github.io/prts-design/guide/
- Design foundations: https://mooncellwiki.github.io/prts-design/foundations/principles
- Components: https://mooncellwiki.github.io/prts-design/components/
- MediaWiki content styles: https://mooncellwiki.github.io/prts-design/content/
- Skin chrome: https://mooncellwiki.github.io/prts-design/chrome/
- Full-page patterns: https://mooncellwiki.github.io/prts-design/patterns/
- Storybook: https://mooncellwiki.github.io/prts-design/storybook/

Treat the live documentation as the authority for exact token names, component class names, HTML structure, props, variants, responsive behavior, and implementation status. This skill teaches how to use the system deeply; it is **not** a replacement for checking component examples.

## 1. Non-negotiable design philosophy

PRTS Design's visual identity is **"archive + terminal"**: a disciplined information interface inspired by Arknights' official website and in-game UI. It is not a glowing spaceship cockpit.

### Core principles

1. **Grayscale carries information; accent colors direct attention.** Most of the page is black, white, and neutral gray. Cyan/blue is reserved for actionable or selected states, links, primary actions, and meaningful emphasis.
2. **Use hard geometry.** Panels, cards, buttons, tables, and layout blocks are predominantly square-cornered. Do not round everything, clip corners, or use parallelograms.
3. **Hierarchy comes from structure, not decoration.** Use left accent bars, short rules, inverse black/white title strips, borders, corner markers, restrained hatch patterns, and halftone textures.
4. **Dark and light are two first-class themes.** "Terminal" dark and "Archive" light must both look intentionally designed. Light mode is not a token inversion or afterthought.
5. **Chinese is the primary reading language.** Use a legible Chinese sans-serif for body copy. Latin display faces are sparse typographic instruments, not a replacement for Chinese headings.
6. **Information density must remain readable.** The system is suited to archives, catalogs, wiki pages, dashboards, structured data, and operational tools. Dense does not mean cramped.
7. **Every decoration has a role.** If a bar, label, icon, pattern, or color does not communicate hierarchy, state, category, or interaction, remove it.

### Explicit anti-patterns

Do not use:
- Neon glow, text-shadow glow, luminous borders, cyberpunk gradients, or large blurred light blobs.
- Glassmorphism, translucent floating cards, excessive backdrop blur, or layered soft shadows.
- Rounded-card dashboards, pill-shaped buttons everywhere, or large radii as the default.
- 45-degree clipped panel corners, slanted card silhouettes, parallelogram buttons, diagonal ribbons, or arbitrary slanted borders.
- Cyan text for every eyebrow label, metadata caption, or decorative English word.
- Yellow as the dominant brand color.
- Red as a routine accent; reserve it for danger, urgent alerts, or NEW-like emphasis.
- English all-caps subtitles on every heading.
- Random hexagons, circuit-board traces, scanlines, grids, stars, or sci-fi HUD clutter that is not part of a documented pattern.
- Emoji as a substitute for a coherent icon system.
- Decorative progress bars, fake telemetry, fake system status, or invented metrics.

**Important geometry distinction:** independent diamond motifs are allowed in specific semantic roles (e.g. list bullets, timeline nodes, loading motif, enemy threat rating). This does not authorize diamond-shaped cards or clipped panel corners.

## 2. Design tokens and visual foundations

Use the system's CSS variables rather than scattering literal values. Verify exact variable names in the current "色彩", "字体与排版", and "尺寸、动效与层级" documentation before implementation.

### Color roles

Known signature reference colors:
- Dark-theme cyan accent: `#18D1FF`
- Light-theme blue accent: `#0098DC`
- Secondary yellow: `#FFD800`

These are reference signature values, not permission to hardcode all colors. Prefer semantic tokens such as the documented `--ak-*` variables. Typical roles include:
- Canvas/background
- Surface/panel
- Elevated or inverse surface
- Main foreground
- Muted foreground
- Border/subtle border
- Accent/link/accent-hover
- Semantic success, warning, danger
- Rarity/profession/game-data colors where relevant

Rules:
- Cyan/blue = link, focus, selected state, primary action, meaningful accent bar.
- Yellow = secondary emphasis, rarity, notice, unread indicator when the component calls for it.
- Red = destructive/danger/urgent/NEW only.
- Neutral grays = most labels, metadata, dividers, secondary information.
- Never rely on color alone to communicate status; include text, icon, shape, or accessible state.
- Test every semantic role in both themes. A color that works on dark may fail on light.

### Typography

- Chinese body: system Chinese sans-serif or a deliberate equivalent such as Noto Sans SC / Source Han Sans SC.
- Body copy should be comfortable for long reading; the principles document specifies a generous body rhythm (around 1.7 line-height).
- Display/Latin fonts such as Oswald, Bender, Novecento Sans Wide, or Chakra Petch are for selective large numerals, short uppercase labels, identifiers, and display accents.
- Do not use techno/monospace fonts for paragraphs, table body text, or every number.
- Keep Chinese headings in Chinese. English subtitles are optional and sparse (typically one or two deliberate uses per page, not a repeated decoration).
- Use tabular numerals for aligned metrics when appropriate.
- Preserve a clear type scale: page title > section heading > component title > body > metadata/caption.

### Shape, borders, depth

- Default `border-radius: 0`.
- The documented small input-radius exception is subtle (around 2px); native radio circles, avatar circles when explicitly appropriate, item artwork frames, counters, and progress/loading shapes retain their semantic shape.
- Prefer crisp 1px borders, solid dividers, accent rules, and flat surfaces.
- A strong accent stripe combined with a thin border must preserve square joins. Follow the component's documented border technique (the design principles mention `border-image` where needed to avoid diagonal joins).
- Do not add generic drop shadows to every surface. Use depth only where the component/pattern explicitly calls for it.

### Patterns and motifs

Use sparingly and intentionally:
- Solid accent strip / short accent rule.
- Black/white inverse title bar.
- Small corner triangle as a selected/current marker.
- Restrained diagonal hatch as a warning, disabled, locked, or special background when the relevant component documents it.
- Halftone dot texture as a background accent, not a universal card fill.
- Independent Originium-inspired diamond for documented list/timeline/loading/threat semantics.
- White line-art game glyphs; apply the documented glyph treatment (e.g. `.ak-glyph`) so they remain legible in light mode.

Do not invent a new decoration language when the system already provides one.

## 3. Theme architecture: Terminal and Archive

Both themes are mandatory design targets unless the user explicitly requests a single theme.

- Dark theme: "Terminal" — restrained deep neutral surfaces, readable gray hierarchy, cyan interaction accent.
- Light theme: "Archive" — clean paper-like neutral surfaces, dark text, blue interaction accent.
- Prefer the design system's built-in theme variables and theme mechanism. Do not create a second parallel palette.
- Support system preference and a deliberate user override when the project needs a theme switcher.
- Persist theme choice only if the product already has a persistence convention; do not introduce unnecessary storage.
- Ensure charts, SVGs, code blocks, tables, disabled states, borders, overlays, and form controls also adapt.
- If a page supports local theme scopes, use the documented scope mechanism rather than forcing the entire application to change.
- Verify focus, hover, active, visited, selected, disabled, error, and empty states in both themes.

A valid implementation is not "dark mode looks right, light mode is tolerable." Both should look like finished PRTS interfaces.

## 4. Choose the correct integration path

First inspect the existing project: framework, build tool, CSS strategy, routing, component library, and current design tokens. Preserve its architecture unless there is a strong reason to change it.

### A. Plain HTML, static site, backend templates, or non-Vue frontend

Use the framework-independent CSS package:
- npm: `@mooncellwiki/prts-design-css`
- CDN example (pin the documented version; do not blindly use `latest`):  
  `https://cdn.jsdelivr.net/npm/@mooncellwiki/prts-design-css@0.1/dist/prts-design.min.css`
- Add `class="ak-scope"` to the page root or the isolated application region.
- Set the page canvas using the documented background token (the standalone CSS does not globally set `html`/`body` background).
- Copy the exact DOM/class structure from each component page's **HTML** example.

### B. Vue 3 application

The Vue package is:
- `@mooncellwiki/prts-design-vue`

Use the Vue implementation when the project is Vue 3 and needs component state, keyboard interaction, or built-in accessibility behavior. Follow the current Vue guide and component API docs. Wrap the relevant subtree with the documented `<AkScope>` / scope mechanism when required.

**Maturity warning:** the documentation identifies CSS implementations as stable/available while Vue implementations are experimental. Verify the installed package version and current API before depending on Vue component props or events. Do not assume a Vue API from memory.

### C. Existing application or another framework

Do not rewrite the app merely to use this design language. Options:
1. Use the CSS package and exact `.ak-*` HTML structures.
2. Create thin framework wrappers around documented HTML structures.
3. Reuse existing controls only when their visual and interaction behavior can be brought into conformance.

The CSS is the visual source of truth. Vue components render the same structure and manage state/accessibility; they are not a separate visual design system.

### D. MediaWiki skin/template context

Only use the skin/chrome and MediaWiki content rules if the target is actually MediaWiki. Do not copy MediaWiki-specific page selectors or global prose behavior into a normal SPA.

### Import order and scope

- For the standalone bundle, use the documented single-file stylesheet.
- If importing individual files, follow the exact order in the package's CSS index: tokens and scope first, then the component layers and dependencies. Do not guess import order.
- `ak-scope` establishes typography, foreground, and component baseline. It can wrap the whole page or a single embedded region.
- Keep the host site's global `body`, `html`, and native element styles from leaking into the component region.
- For a component placed inside a prose-styled host, apply `ak-not-prose` to the component's outer root when appropriate. This prevents global heading/list/link rules from corrupting the component. Do not try to re-enable prose inside that isolated subtree; split prose and component blocks into siblings.

## 5. Component system: select by information purpose

Do not build every section from generic cards. Select a component based on the kind of information and interaction being represented. The catalog below is a semantic map; always open the component documentation for exact class names, HTML, variants, props, accessibility, and current implementation status.

### General-purpose components

**Foundation and layout**
- Button: primary action, contrast/inverse action, danger action. Keep one dominant primary action per action group.
- Card: bounded information unit with optional image, eyebrow, title, footer, accent bar, or selected marker.
- Divider: section separation, short accent rule, hatch divider, labeled divider, inline divider.
- Heading: section heading with left accent bar; English subtitle is optional.
- Panel: titled content region, optionally inverse title bar or collapsible.
- Scope: typography/theme boundary for the design system.

**Forms and inputs**
- Checkbox: boolean or multi-select; supports indeterminate patterns where documented.
- Chip: compact toggle/filter option.
- Field: label + control + helper/error message; use it to associate accessible labels and validation.
- Input: text input/textarea variants and grouped prefix/suffix patterns.
- InputNumber: numeric stepper with increment/decrement and keyboard behavior.
- Kbd: keyboard shortcut display.
- Radio: mutually exclusive choice; segmented variants where documented.
- Search: search field with search affordance, clear action, and shortcut hint.
- Select: styled native select; preserve native platform selection/keyboard behavior.
- Slider: bounded numeric adjustment.
- Switch: immediate binary setting; do not use it for actions that require an explicit save/submit.

**Data display**
- Avatar: square identity image; initials/fallback and avatar groups.
- Badge: unread count or dot; yellow is common for ordinary notice, not red by default.
- Empty: no results, no records, missing page, or unavailable content.
- Skeleton: content-shaped loading placeholder.
- Stat: one important metric with label/value and optional delta.
- Table: structured data, sorting, compact/striped modes, numeric alignment.
- Tag: short category/status marker; red is reserved for NEW/urgent semantics.
- Timeline: chronological records with line and diamond nodes.

**Navigation and switching**
- Accordion: disclosure/collapsible region; native details pattern where appropriate.
- Breadcrumb: hierarchy and return navigation.
- Dropdown: action/navigation menu with keyboard support.
- FAB / Back-to-top: contextual floating action, not a permanent decorative orb.
- Pagination: long-list page navigation.
- Stepper: ordered, usually non-interactive progress stages.
- Tabs: peer content panels; choose underline/block/segmented/vertical style according to context.

**Feedback**
- Cbox: editorial/body notice block (e.g. related note, archive note, spoiler notice).
- Dialog: modal confirmation or focused workflow; drawer variant for side tasks.
- Message: persistent or inline system feedback (info/success/warning/danger).
- Progress: determinate/indeterminate progress; segmented or circular only when meaningful.
- Spinner: loading indicator; use sparingly and pair with context when needed.
- Toast: transient confirmation for completed actions, not critical errors.
- Tooltip: short supplementary hint; do not hide essential information inside it.

### Arknights-specific components (adapt semantically, not literally)

Use these when the product has analogous data. Do not insert game-specific operator/rarity terminology into an unrelated business application just to look authentic.

**Identity and classification**
- Elite, Level: tier/level/status progression.
- Op Card, Op Row: identity cards and compact entity rows; adapt only when an entity catalog benefits from this visual grammar.
- Phase Tabs: mutually exclusive stages/versions.
- Pot List, Potential: tiered upgrades or capability levels.
- Profession: category/subcategory with icon.
- Rarity: tier classification and associated semantic color.
- Trust: relationship/affinity-style percentage only if the product truly has such a metric.

**Skills and resources**
- Item: resource/material icon and quantity.
- Materials: staged resource requirements.
- RichText: styled inline terms, values, and glossary hints.
- Skill, SkillLevels, SkillMatrix, SkillSheet: capability summary, tier selection, parameter comparison, full level matrix.
- SP: resource/trigger type and numeric parameters.
- Talent, TalentTable: capability summary and condition-dependent effects.

**Profiles and attributes**
- Archive: unlockable/related record summary.
- Attrs: compact attribute metric grid.
- Dialogue: speaker/statement transcript layout.
- Dossier: long-form profile section, locked/redacted states.
- KV: key/value specification list.
- Module: multi-stage module/specification panel.
- Range: grid/range visualization.
- Voice: media/transcript list with playback state.

**Stages and events**
- Camp: organization/faction mark.
- Enemy: threat/priority entity card.
- Event: time-bounded campaign/event status.
- Hero: large title/cover banner; use as a deliberate page-level hero, not every section.
- News: editorial/news feature banner.
- Stage: mission/stage metadata.

### Semantic translation for non-game products

When building an ordinary SaaS, developer portal, analytics dashboard, CMS, or community website, map the visual grammar to the product's real domain:

| PRTS concept | Appropriate generic use |
|---|---|
| Operator identity | User, product, service, project, asset, record |
| Rarity / profession | Real classification, plan tier, category, severity |
| Elite / level / phase | Version, lifecycle stage, maturity, workflow phase |
| Materials / item | Inventory, dependencies, resource requirements |
| Skill / talent | Feature, capability, rule, configuration |
| Dossier / archive | Detail page, audit record, profile, documentation |
| Stage / event | Workflow step, release, campaign, scheduled event |
| Enemy / threat | Incident, risk, alert, priority item |
| Attributes / KV | Metrics, specifications, key-value metadata |
| Timeline | Activity history, deployment history, milestones |
| Range | Coverage matrix, compatibility map, permission matrix |

Do not copy lore labels or fake game stats into business interfaces. Translate the structure, not the fiction.

## 6. Page composition: build complete interfaces, not isolated widgets

A strong PRTS page uses multiple visual layers consistently. Plan the page before coding.

### Typical application shell

1. **Global header**: compact brand/identity, primary navigation, search or utility actions. Use a strong neutral surface and clear separators.
2. **Page identity**: breadcrumb, Chinese page title, optional concise identifier/English kicker, contextual action(s).
3. **Primary navigation**: tabs or a side navigation only when the information architecture requires it.
4. **Main content**: use a deliberate grid with consistent gutters; avoid a wall of equal cards.
5. **Supporting rail**: related metadata, filters, status, quick actions, or table of contents where useful.
6. **Footer/status region**: low-emphasis metadata, version, source, or operational status.

Use the documented skin chrome as inspiration for shell composition, but do not assume the full MediaWiki skin is included in the standalone CSS package.

### Section hierarchy

- Begin a section with a clear heading and a single meaningful accent treatment.
- Group related information in panels, tables, or lists.
- Use cards for discrete entities, not as the default wrapper for every paragraph.
- Use tables for comparable structured records; align numeric columns consistently.
- Use tabs only for peer views. Do not hide unrelated page sections behind tabs.
- Use accordions for optional/secondary detail, not to conceal essential information.
- Use empty/loading/error states as designed components, not blank whitespace or browser alerts.

### Information density

- Preserve enough whitespace around major groups to create scan paths.
- Within dense tables, reduce padding carefully but keep text and hit targets readable.
- Align labels, values, metadata, and actions on consistent axes.
- Prefer compact labels and structured metadata over repeated explanatory prose.
- Do not add a card around every statistic; use Stat in a row/grid when that is the correct semantic pattern.
- Avoid dashboard bento layouts by default if the data is fundamentally tabular or sequential.

### Responsive behavior

- Desktop: use a clear content grid and optional side rail.
- Tablet: reduce columns and move secondary rails below or into a controlled disclosure.
- Mobile: collapse navigation intentionally, stack panels, allow tables to scroll horizontally when necessary, preserve readable tap targets.
- Do not merely scale down a desktop three-column grid until it becomes cramped.
- Test long Chinese labels, long IDs, empty values, large numbers, and translated text.

## 7. Interaction and accessibility

A visual imitation without correct interaction states is incomplete.

- Use semantic HTML (`button`, `a`, `label`, `input`, `select`, `table`, `dialog`, `details`) and the documented component structure.
- Every input needs a programmatic label; helper and error text should be associated with the control.
- Preserve keyboard operation: visible focus, logical tab order, Escape behavior for dialogs/menus, arrow navigation for tabs/menus where applicable.
- Use `aria-selected`, `aria-expanded`, `aria-controls`, `aria-current`, `aria-live`, and other attributes only when they correctly describe state.
- Do not make a `div` clickable when a button or link is appropriate.
- Do not remove focus outlines unless replaced by a clearly visible PRTS-compatible focus treatment.
- Maintain sufficient contrast in both themes.
- Respect `prefers-reduced-motion`; avoid unnecessary movement.
- Loading, success, warning, failure, disabled, selected, hover, focus, and empty states all need considered designs.
- Do not use a toast as the only signal for a critical failure or irreversible action.
- Confirm destructive actions in a dialog and label the destructive action clearly.

## 8. Motion and feedback

Motion should clarify state changes, not simulate futuristic machinery.

- Use short, restrained transitions for hover, selected, disclosure, and focus changes.
- Use the documented loading motif or a simple progress state for actual work.
- Avoid perpetual animated backgrounds, scanline loops, pulsing glow, random particles, and ornamental telemetry.
- Never animate layout in a way that causes content jumps or harms reduced-motion users.
- A switch should reflect an immediate setting change; a submit button should show pending and completion/error states.
- Disable repeated submissions while a request is in flight where appropriate.

Check the exact motion tokens and component behavior in the current documentation before inventing durations or easing curves.

## 9. Icons, imagery, and game assets

- Prefer the design system's documented inline SVG icon approach and icon naming conventions.
- Use icons consistently in size, stroke, alignment, and optical weight.
- Icons inherit `currentColor` unless the documented structure says otherwise.
- Give icon-only controls accessible names; mark purely decorative icons as hidden from assistive technology.
- Game glyph assets (operator class, elite, faction, item, etc.) are not necessarily bundled with the standalone CSS. Supply real assets only when licensed and available.
- Use the documented glyph inversion behavior (e.g. `.ak-glyph`) for white line-art assets on light backgrounds.
- Do not scrape or redistribute copyrighted Arknights artwork without permission. A visual style can be reproduced with original assets, CSS, and licensed iconography.
- Do not use random stock sci-fi imagery as a substitute for the restrained PRTS language.

## 10. Implementation workflow (mandatory)

Follow this sequence for every substantial design/build task.

### Step 1 — Inspect the project

Identify:
- Framework and version.
- Existing component library and styling approach.
- Build and package manager.
- Routing and layout structure.
- Existing theme support.
- Target browsers and responsive breakpoints.
- Whether PRTS CSS/Vue package is already installed.

Do not overwrite existing architecture or introduce a new UI library without justification.

### Step 2 — Clarify the product's information model

List the actual entities, user tasks, statuses, key metrics, filters, and primary actions. Decide which information is:
- Primary
- Supporting
- Optional
- Historical
- Actionable
- Warning/error

Do not invent data or add meaningless "game-like" statistics.

### Step 3 — Map each region to PRTS patterns

Create a compact component map before coding:
- Shell / page header
- Navigation
- Main data display
- Forms and filters
- Feedback and overlays
- Empty/loading/error states
- Responsive transformations

For each region, name the PRTS component/pattern and explain why it fits. Prefer semantic components over custom one-off CSS.

### Step 4 — Read the live docs for the chosen components

For every component actually used:
1. Open its page in the live documentation.
2. Inspect the visual examples and all relevant variants.
3. Copy the exact **HTML** structure and class names.
4. Inspect CSS notes, theme behavior, responsive rules, and accessibility guidance.
5. If using Vue, inspect the current Vue API and implementation status.
6. Do not fabricate class names, modifiers, props, slots, or token names.

If the docs are unavailable, say which details are unverified and use only known documented structures. Do not claim exact system compliance based on guesswork.

### Step 5 — Establish tokens and themes first

- Install/import the correct package.
- Add the correct scope root.
- Use semantic variables for all colors, typography, borders, and spacing.
- Set the page canvas explicitly where required.
- Implement both Terminal and Archive themes before polishing individual components.
- Check host CSS conflicts and apply the documented isolation pattern.

### Step 6 — Build from macro to micro

Recommended order:
1. Page canvas and global shell.
2. Grid, spacing, and content widths.
3. Page identity and navigation.
4. Panels, tables, lists, and cards.
5. Forms and action groups.
6. Status, dialogs, tooltips, toast, loading, and empty states.
7. Typography and icon alignment.
8. Responsive behavior.
9. Fine decorative motifs.

Do not start by polishing a hero card while the overall page hierarchy is unresolved.

### Step 7 — Add real interaction

Implement actual state and data flow. All visible controls must work:
- Search filters the relevant dataset.
- Tabs switch their panels.
- Sorting changes table order.
- Pagination changes records.
- Buttons execute their labeled action.
- Forms validate and expose errors.
- Dialogs open, close, and manage focus.
- Theme control changes the full interface.
- Loading and error states reflect real asynchronous work.

No dead buttons, fake links, decorative toggles, or placeholder actions in a deliverable.

### Step 8 — Visual QA in both themes and all viewports

Inspect at least:
- Desktop wide
- Desktop narrow / tablet
- Mobile
- Terminal dark theme
- Archive light theme

Check:
- Square geometry and border joins.
- Accent color usage.
- Chinese font fallback and line wrapping.
- Table density and numeric alignment.
- Long text and overflow.
- Focus and hover states.
- Disabled and error states.
- Icon contrast and baseline alignment.
- Reduced motion.
- Contrast and keyboard usability.

### Step 9 — Final conformance audit

Before declaring complete, verify:
- [ ] The page reads as "archive + terminal", not generic cyberpunk.
- [ ] Neutral grayscale dominates.
- [ ] Cyan/blue is reserved for real interaction/emphasis.
- [ ] Yellow and red are semantically restrained.
- [ ] Panels and cards use square geometry.
- [ ] No glow, glassmorphism, gratuitous gradients, or diagonal clipping.
- [ ] Chinese is the primary typography.
- [ ] English display type is sparse and purposeful.
- [ ] Both themes are equally polished.
- [ ] Components use documented structure and variants.
- [ ] No invented `.ak-*` class, token, prop, or game asset.
- [ ] Responsive layouts and interaction states are complete.
- [ ] No visible control is inert.
- [ ] Accessibility has been checked.

## 11. Code quality rules

- Prefer semantic component composition over long monolithic JSX/Vue templates.
- Keep domain data separate from presentation.
- Keep theme tokens centralized; do not scatter one-off hex values.
- Avoid `!important` as a shortcut for host-style conflicts.
- Avoid global selectors that leak outside the PRTS scope.
- Do not fork or reimplement a documented component's CSS unless a genuine product requirement cannot be met with its API.
- Keep custom CSS limited to product-specific layout and genuinely missing patterns.
- Use CSS Grid/Flexbox for layout; do not fake layout with absolute positioning.
- Make states explicit and testable.
- Preserve the repository's linting, formatting, and type-checking conventions.

## 12. How to use this skill in a coding-agent task

When the user asks to create or redesign a page:
1. Read this skill completely.
2. Inspect the repository and identify its framework.
3. Ask only for genuinely missing product requirements; otherwise infer layout from existing product data and code.
4. Browse the PRTS Design docs for the exact components needed.
5. Produce a page-level design plan and component mapping.
6. Implement the whole page, not just a palette or a sample card.
7. Run available checks/builds and fix errors.
8. Review screenshots or browser rendering in both themes and responsive sizes when tools are available.
9. Report which PRTS components/patterns were used, what was verified against docs, and any remaining deviations.

If the user says "make it more Arknights-like" or "use PRTS Design", interpret that as the complete design language described here—not as "make it dark blue".

## 13. Documentation and licensing discipline

- The PRTS Design documentation is published under CC BY-NC-SA 4.0 according to the site footer. Respect attribution, non-commercial, and share-alike terms when reusing documentation text or covered material; review the license before redistributing substantial copied content.
- Arknights game assets remain the property of Hypergryph/Yostar and are not made open merely because the design documentation references them.
- This skill is an implementation guide and summary, not a claim of ownership or official affiliation.
- Re-check the live site before implementation because package versions, tokens, component APIs, and implementation status may change.

## 14. Reference map: what to inspect for each task

| Task | Documentation |
|---|---|
| Overall visual direction | Foundations → Design principles |
| Exact colors and semantic tokens | Foundations → Color |
| Font choices, hierarchy, line-height | Foundations → Typography |
| Spacing, motion, z-index | Foundations → Size, motion, hierarchy |
| Hatching, halftone, accent strips, corner markers | Foundations → Arknights decorations |
| SVG and game glyph usage | Foundations → Icons |
| Keyboard, focus, contrast, semantics | Foundations → Accessibility |
| Buttons, cards, panels, dividers | Components → Basic/layout |
| Inputs, search, select, switch, filters | Components → Form/input |
| Tables, stats, tags, timeline, empty/loading | Components → Data display |
| Breadcrumbs, dropdown, tabs, pagination | Components → Navigation |
| Dialog, message, toast, tooltip, progress | Components → Feedback |
| Game-inspired domain modules | Components → Arknights components |
| Plain HTML integration | Guide → HTML |
| Vue integration | Guide → Vue |
| MediaWiki integration | Guide → Templates / skin |
| Header, sidebar, page title, TOC, footer | Skin chrome |
| Real page-level composition | Full-page patterns |
| Component states and visual inspection | Storybook |

## 15. Final instruction

**Depth is measured by fidelity, not by the number of decorations.** A page with correct hierarchy, precise neutral surfaces, restrained accent use, crisp geometry, semantic components, two complete themes, and real interactions is more faithful to PRTS Design than a page covered in blue gradients, glowing borders, and pseudo-HUD ornaments.
