---
name: locatorstrategy
description: Choose reliable Playwright locators for browser automation, preferring user-facing and accessible locators over CSS or XPath.
---

# Playwright locator strategy

Use this skill when writing or reviewing Playwright tests and page objects that need to find or interact with page elements.

## Locator priority

Choose the most user-facing, resilient locator available, in this order:

1. `getByRole()` with an accessible role and name. This is the preferred choice for interactive elements and reflects how users and assistive technology find them.
2. `getByLabel()` for form controls associated with a visible label.
3. `getByPlaceholder()` for inputs when a meaningful placeholder is the best available user-facing identifier.
4. `getByText()` for visible, stable text when the element has no more suitable role or label.
5. `getByAltText()` or `getByTitle()` when those attributes provide the relevant user-facing name.
6. `getByTestId()` when user-facing attributes are unavailable or unsuitable, and the project has stable test IDs.
7. CSS selectors or XPath only as a last resort, when the preferred options cannot reliably identify the element.

## Instructions

- Prefer locators that describe what the user sees or how the control is named, rather than its DOM structure or styling.
- Make locators specific enough to identify the intended element uniquely. Scope them to a meaningful parent when needed, and check for ambiguity rather than selecting the first match arbitrarily.
- Prefer Playwright's locator APIs and web-first assertions; they provide auto-waiting and retry behavior. Avoid fixed sleeps to wait for elements.
- Use stable test IDs only when adding or relying on a user-facing locator is not practical. Keep test IDs intentional and consistent with project conventions.
- Avoid selectors tied to generated class names, layout, element order, or incidental DOM nesting; these are likely to break after unrelated UI changes.
- Use CSS or XPath only when the DOM exposes no suitable semantic or test-specific hook. Keep such selectors short and document non-obvious structural assumptions.
- Do not choose XPath simply because it is familiar. Prefer a role, label, text, or test ID when it identifies the same element reliably.

## Examples

Preferred:

```ts
page.getByRole("button", { name: "Sign in" });
page.getByLabel("Email address");
page.getByTestId("account-menu");
```

Last-resort CSS or XPath when no reliable semantic or test-ID locator is available:

```ts
page.locator("form[data-purpose='sign-in'] button[type='submit']");
page.locator("xpath=//form[@data-purpose='sign-in']//button[@type='submit']");
```