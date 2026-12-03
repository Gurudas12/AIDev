---
name: avoidpassword
description: Prevent hardcoded or exposed passwords in test automation code, fixtures, logs, and documentation.
---

# Avoid passwords in automation

Use this skill when creating, reviewing, or updating an automation framework that authenticates with a username and password.

## Instructions

- Never put a real password, access token, or other secret directly in test code, page objects, fixtures, configuration files, test plans, screenshots, or documentation.
- Do not add credentials to source control, even if a repository is private or the account is intended for testing.
- Read credentials at runtime from environment variables or an approved secret store. Keep local secret files out of version control and follow the repository's existing configuration pattern.
- Use a clear variable name such as `process.env.TEST_PASSWORD`; do not provide a real credential as a fallback or default.
- For tests that do not need a real authenticated session, use empty values, invalid values, or non-secret placeholders that exercise the intended validation behavior.
- Keep secrets out of console output, assertion messages, traces, reports, screenshots, and error messages. Mask or redact credential fields when reporting failures.
- Do not ask users to paste secrets into chat or include them in generated examples. Explain which environment variable or approved secret-store entry they should configure instead.
- When reviewing existing automation, identify potential secret exposure and recommend moving credentials to runtime configuration. Do not repeat any discovered secret in the response.
- If a task requires a usable test account, refer to it by configuration key or secret-store name; never invent or embed its password.

## Example

```ts
const password = process.env.TEST_PASSWORD;

if (!password) {
  throw new Error("TEST_PASSWORD must be configured in the test environment");
}

await loginPage.login(process.env.TEST_USERNAME ?? "", password);
```

The example reads the credential at runtime, does not include a password value, and fails clearly when the required configuration is missing.