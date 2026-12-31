# Contributing

## Commit messages and pull request titles

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages and pull request titles:

```text
type(optional-scope)!: subject
```

Use a lowercase type such as `feat`, `fix`, `docs`, `refactor`, `test`, or `chore`. The scope and `!` are optional; use `!` for a breaking change. If supplied, the scope must be nonempty and contain no spaces or parentheses. Follow the colon with a space and a nonempty, single-line subject. Pull request titles are checked by CI.

Examples:

```text
feat(dashboard): add a daily cost chart
fix!: change the quota signal format
```
