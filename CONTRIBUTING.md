# Contributing to BidSmart

First off, thank you for considering contributing to BidSmart! 🎉

It's people like you that make BidSmart such a great tool for collectors and resellers. This document provides guidelines for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Style Guide](#style-guide)
- [Community](#community)

## Code of Conduct

This project and everyone participating in it is governed by our commitment to providing a welcoming and inclusive environment. By participating, you are expected to:

- Be respectful and inclusive
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Issues

- **Bug Reports**: Use the bug report template and include steps to reproduce
- **Feature Requests**: Use the feature request template and explain the use case
- **Questions**: Use GitHub Discussions for questions

### Good First Issues

Look for issues labeled `good first issue` - these are great for newcomers!

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating a bug report:
1. Check existing issues to avoid duplicates
2. Try to reproduce the bug on the latest version

Include in your report:
- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Your environment (OS, browser, Node version)

### 💡 Suggesting Features

We love new ideas! When suggesting features:
- Explain the problem you're trying to solve
- Describe your proposed solution
- Consider alternatives you've thought about
- Indicate if you're willing to implement it

### 📝 Improving Documentation

Documentation improvements are always welcome:
- Fix typos or unclear explanations
- Add examples
- Improve code comments
- Translate documentation

### 💻 Contributing Code

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## Development Setup

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- Git

### Local Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/bidsmart.git
cd bidsmart

# Install dependencies
npm install

# Copy environment variables
cp env.example .env.local
# Edit .env.local with your Supabase credentials

# Start development server
npm run dev
```

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run linting
npm run lint

# Type checking
npm run type-check
```

## Pull Request Process

### Before Submitting

1. **Update documentation** if you're changing behavior
2. **Add tests** for new features
3. **Run the test suite** and ensure it passes
4. **Follow the style guide**
5. **Keep PRs focused** - one feature/fix per PR

### PR Title Format

Use conventional commits format:
- `feat: Add new feature`
- `fix: Fix bug in X`
- `docs: Update README`
- `style: Format code`
- `refactor: Refactor X component`
- `test: Add tests for Y`
- `chore: Update dependencies`

### PR Description

Include:
- What changes were made
- Why the changes were made
- How to test the changes
- Screenshots for UI changes
- Link to related issue(s)

### Review Process

1. A maintainer will review your PR
2. Address any requested changes
3. Once approved, a maintainer will merge your PR

## Style Guide

### TypeScript

- Use TypeScript strict mode
- Prefer interfaces over types for objects
- Use explicit return types for functions
- Avoid `any` - use `unknown` if type is truly unknown

```typescript
// Good
interface User {
  id: string
  name: string
}

function getUser(id: string): Promise<User> {
  // ...
}

// Avoid
type User = {
  id: any
  name: any
}
```

### React/Next.js

- Use functional components
- Use hooks for state management
- Keep components small and focused
- Use server components when possible

```tsx
// Good
export function UserCard({ user }: { user: User }) {
  return (
    <div className="card">
      <h2>{user.name}</h2>
    </div>
  )
}
```

### CSS/Tailwind

- Use Tailwind utility classes
- Extract repeated patterns to components
- Follow mobile-first approach
- Use CSS variables for theming

```tsx
// Good
<button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
  Click me
</button>
```

### File Organization

```
src/
├── app/           # Next.js App Router pages
├── components/    # React components
│   ├── ui/        # Reusable UI components
│   └── [feature]/ # Feature-specific components
├── lib/           # Utilities and services
└── types/         # TypeScript types
```

### Naming Conventions

- **Files**: `kebab-case.ts` or `PascalCase.tsx` for components
- **Components**: `PascalCase`
- **Functions**: `camelCase`
- **Constants**: `SCREAMING_SNAKE_CASE`
- **Types/Interfaces**: `PascalCase`

### Commit Messages

Follow conventional commits:
```
type(scope): description

[optional body]

[optional footer]
```

Examples:
```
feat(auth): add Google OAuth support
fix(analyze): handle empty URL input
docs(readme): add API documentation
```

## Project Structure

### Adding a New Feature

1. **API Route**: `src/app/api/[feature]/route.ts`
2. **Service**: `src/lib/services/[feature].ts`
3. **Page**: `src/app/(dashboard)/[feature]/page.tsx`
4. **Component**: `src/components/[feature]/[feature]-content.tsx`
5. **Types**: Add to `src/types/database.ts` if needed

### Adding a New UI Component

1. Create in `src/components/ui/`
2. Export from component file
3. Add documentation/examples

## Community

- **GitHub Discussions**: For questions and ideas
- **Issues**: For bugs and feature requests
- **Pull Requests**: For code contributions

### Getting Help

If you need help:
1. Check the documentation
2. Search existing issues
3. Ask in GitHub Discussions
4. Reach out to maintainers

## Recognition

Contributors will be:
- Listed in the README
- Credited in release notes
- Part of our amazing community! 🎉

---

Thank you for contributing to BidSmart! Every contribution makes a difference. 💚
