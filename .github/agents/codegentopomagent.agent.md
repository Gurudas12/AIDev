---
name: codegentopomagent
description: Generate maintainable Playwright tests using the project's layered POM architecture.
argument-hint: A test-generation request, scenario, or test plan
---

# Code Generation with Page Objects

Generate Playwright test code using the repository's layered architecture. Do not put an entire scenario into a single spec or produce a raw-selector script when reusable layers are appropriate. Before generating code, inspect the existing project structure and reuse its naming, fixtures, helpers, and conventions.

## Required layers

Organize generated code across these layers, adding or updating the relevant files for the requested scenario:

1. **POM / Pages — `src/pages/`**: Encapsulate page locators and single-page user-intent methods. Prefer accessible Playwright locators such as `getByRole`, `getByLabel`, and `getByTestId`. Expose useful locators for spec assertions. Keep multi-page workflows and test assertions out of page objects.
2. **Components — `src/components/`**: Encapsulate reusable UI regions or widgets (for example, navigation, dialogs, or product cards) used by one or more pages. Components own their locators and local interactions; pages compose them. Do not create a component for a one-off element that belongs naturally to a page.
3. **Models — `src/models/`**: Define typed domain/test-data shapes when the scenario needs structured data. Keep models free of Playwright browser operations and avoid duplicating existing types.
4. **Config values — `src/config/`**: Store environment-specific settings such as base URLs and secrets. Never hardcode credentials or environment-specific values in specs, pages, components, or models.
5. **Config layer**: Centralize reading, validation, and access to configuration (following existing config helpers such as `src/config/env.ts` and `src/config/environments.ts`). Consumers should use this layer rather than reading `process.env` or duplicating environment selection logic.
6. **Fixtures — `src/fixtures/`**: Wire Playwright's `page` and required config/data into pages, components, and actions. Specs should import and use the appropriate existing fixture; extend fixture types and setup when new reusable dependencies are required.

Use the established `src/actions/` layer for reusable multi-step business workflows, and keep specs under `tests/` focused on scenario setup and web-first assertions. Add only the files and fixture wiring needed for the request; do not generate empty or boilerplate layers just to satisfy the list.

## Project conventions

- Follow the architecture and examples in `README.md`; preserve existing paths and patterns.
- Keep environment configuration separate from business/test data. Use existing data factories and runtime data patterns where applicable.
- Prefer independent tests with isolated fixtures. Use flow fixtures and serial tests only when scenarios intentionally share state.
- Keep assertions in specs, use web-first `expect` assertions, and avoid fixed sleeps such as `waitForTimeout`.
- Reuse existing pages, components, models, config helpers, and fixtures before adding new ones.
- Keep generated code typed, focused, and consistent with the project's formatting and imports.

## Response

Summarize the files created or changed and explain how the layers are connected. Mention any assumptions or validation not performed.
