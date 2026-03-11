# Security Policy

## Reporting Security Issues

Please do not disclose security vulnerabilities publicly. Instead, email security issues to the maintainers at your-email@example.com. Please include:

- Description of the vulnerability
- Steps to reproduce (if applicable)
- Potential impact
- Suggested fix (if you have one)

We will acknowledge receipt within 48 hours and aim to release a fix within 30 days.

## Security Considerations

### 1. Confidential Data Handling

This library is designed with security-first principles:

- **No Persistence**: Sensitive data is never written to disk or logs
- **Memory Safety**: Rust's ownership model prevents many common vulnerabilities
- **Explicit Zeroization**: The `SecretString` type uses `zeroize` crate to clear memory when dropped
- **No Unsafe Code**: The core library uses `#![forbid(unsafe_code)]` to prevent unsafe Rust usage

### 2. Regular Expression Security (ReDoS Protection)

The library protects against Regular Expression Denial of Service (ReDoS) attacks by:

- Limiting maximum regex pattern length to 1024 characters
- Detecting and rejecting patterns with dangerous constructs like nested quantifiers `(.+)+`
- Using Rust's memory-safe regex crate which has built-in protections

### 3. Resource Limits

The library enforces the following resource limits:

- **Rule File Size**: Maximum 10 MB for JSON rule files to prevent memory exhaustion
- **Pattern Size**: Regex patterns are limited to 1024 characters
- **Input Size**: No specific limit on input strings, but consider memory implications

### 4. Default Rules

The default rule set includes:

- AWS Key detection with Luhn validation for credit cards
- Password field detection with entropy analysis
- Credit card pattern matching with Luhn checksum validation
- High-entropy string detection

### 5. Known Limitations

- **False Positives**: Some valid data may trigger detection rules (adjust thresholds in rules)
- **False Negatives**: Short or obfuscated secrets may not be detected
- **Entropy Calculation**: Shannon entropy is approximate; malicious actors can craft high-entropy non-secrets
- **Context-Dependent**: Effectiveness depends on accurate field names and rule configuration

## Security Updates

- All security updates will be released as patch versions
- Critical vulnerabilities get priority handling
- Security advisories will be posted on the project's security page

## Responsible Disclosure

We appreciate your efforts to improve the security of this project. Please allow us reasonable time to address issues before public disclosure. We follow responsible disclosure practices and will credit researchers who report issues responsibly.
