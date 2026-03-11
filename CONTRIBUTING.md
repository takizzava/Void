# Contributing to ConfDetect

Thank you for your interest in contributing to ConfDetect! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

This project adheres to the Rust Community Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps which reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed after following the steps**
- **Explain which behavior you expected to see instead and why**
- **Include screenshots/output if possible**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested enhancement**
- **Provide examples to demonstrate the steps**
- **Describe the current behavior and expected behavior**
- **Explain why this enhancement would be useful**

### Pull Requests

- Follow the Rust style guide and use `rustfmt` for code formatting
- Include appropriate tests for new features
- Update documentation as needed
- Sign your commits
- Follow conventional commit message format

**Commit Message Format:**

```
type(scope): subject

body

footer
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`

Example:
```
fix(core): prevent ReDoS attacks in regex patterns

- Add maximum pattern length check
- Detect dangerous nested quantifiers
- Add tests for ReDoS protection
```

## Development Setup

### Prerequisites

- Rust 1.56+
- Node.js for confdetect-web development
- wasm-pack for WebAssembly builds

### Building

```bash
# Build core library
cd confdetect-core
cargo build

# Run tests
cargo test

# Build with all features
cargo test --all-features

# Run clippy for linting
cargo clippy -- -D warnings

# Format code
cargo fmt
```

### Testing

All pull requests must include tests:

```bash
cd confdetect-core
cargo test --all
cargo test --doc
```

For integration tests:
```bash
cargo test --test '*'
```

### Building WebAssembly

```bash
cd confdetect-wasm
wasm-pack build --target web
```

## Project Structure

```
confdetect-core/        # Core Rust library
confdetect-wasm/        # WebAssembly bindings
confdetect-web/         # React/TypeScript components
examples/               # Implementation examples
  android/              # Kotlin example
  ios/                  # Swift example
  server/               # Node.js server example
tests/                  # Integration tests
```

## Documentation

- Keep documentation up-to-date with code changes
- Use doc comments for public APIs
- Update README.md and examples
- Add examples for new features

## Code Style Guidelines

- Use meaningful variable names
- Keep functions focused and small
- Add comments for complex logic
- Follow Rust naming conventions:
  - `snake_case` for functions and variables
  - `PascalCase` for types
  - `UPPER_SNAKE_CASE` for constants

### Security Guidelines

- Never use `unsafe` code without justification
- Always validate external input (files, JSON, user rules)
- Consider memory usage and performance
- Think about ReDoS and other injection attacks
- Use `zeroize` for sensitive data when appropriate

## Review Process

1. A reviewer will be assigned to your PR
2. Address any feedback or requested changes
3. Ensure all CI checks pass
4. Your PR will be merged once approved

## Release Process

Releases follow semantic versioning (MAJOR.MINOR.PATCH).

- Security fixes: patch version bump
- New features: minor version bump
- Breaking changes: major version bump

## Questions?

Feel free to open an issue if you have questions about contributing.

## License

By contributing to ConfDetect, you agree that your contributions will be licensed under its MIT License.
