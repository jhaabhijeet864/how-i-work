# Security Policy

## Scope

**How I Work** is a documentation and Agent Skill repository. While it does not execute runtime application code itself, security and privacy risks can still arise through:

- Prompt-injection or unsafe instruction patterns inside `SKILL.md` or `references/*.md`
- Accidental exposure of confidential project details, secrets, tokens, or private repository URLs in examples or extraction records
- Unsafe GitHub Actions workflow configurations in `.github/workflows/`

## Reporting a Vulnerability or Sensitive Exposure

If you discover a security issue, unsafe skill instruction, or accidental confidential exposure:

1. **Do not** disclose sensitive details in a public GitHub issue or pull request.
2. Use GitHub's **Private Vulnerability Reporting** (Security Advisories) on the repository if enabled, or contact the repository maintainer directly.
3. Include the affected file path, a clear description of the risk, and a minimal reproduction or remediation suggestion.

## Response Expectations

Reports will be reviewed by the maintainer as promptly as possible, and confirmed issues will be patched on a dedicated branch and documented in [CHANGELOG.md](CHANGELOG.md) once resolved.
