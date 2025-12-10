# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take security seriously at BidSmart. If you discover a security vulnerability, please follow these steps:

### Do NOT

- Open a public GitHub issue for security vulnerabilities
- Disclose the vulnerability publicly before it's been addressed

### Do

1. **Email us directly** at security@bidsmart.com with:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Any suggested fixes (optional)

2. **Allow time for response**
   - We will acknowledge your report within 48 hours
   - We aim to provide a fix within 7 days for critical issues

3. **Coordinate disclosure**
   - We will work with you on timing for public disclosure
   - We will credit you in our release notes (unless you prefer to remain anonymous)

## Security Best Practices for Contributors

When contributing to BidSmart, please ensure:

### Code Security

- Never commit secrets, API keys, or credentials
- Use environment variables for sensitive data
- Validate and sanitize all user inputs
- Use parameterized queries for database operations
- Follow the principle of least privilege

### Dependencies

- Keep dependencies up to date
- Review security advisories for dependencies
- Avoid dependencies with known vulnerabilities

### Authentication & Authorization

- Always verify user authentication before protected operations
- Use Supabase RLS policies for data access control
- Never trust client-side data for authorization decisions

## Security Features

BidSmart implements the following security measures:

- **Authentication**: Supabase Auth with secure session management
- **Authorization**: Row Level Security (RLS) policies on all tables
- **Data Encryption**: TLS for data in transit, encrypted at rest in Supabase
- **Input Validation**: Server-side validation on all API endpoints
- **CSRF Protection**: Built-in Next.js CSRF protection
- **Rate Limiting**: API rate limiting (planned)

## Contact

For security concerns, contact:
- Email: security@bidsmart.com
- Response time: Within 48 hours

Thank you for helping keep BidSmart secure! 🔒
