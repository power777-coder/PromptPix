# Contributing to PromptPix

Thank you for your interest in contributing to PromptPix! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- No harassment or discrimination
- Focus on constructive feedback
- Help others learn and grow

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/PromptPix.git
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

4. **Make your changes**
5. **Commit with clear messages**
   ```bash
   git commit -m "Add amazing feature: description"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**

## Commit Message Guidelines

- Use clear, descriptive messages
- Start with action verb (Add, Fix, Update, etc.)
- Reference issues when applicable
- Keep lines under 72 characters

Example:
```
Add image download feature for gallery

- Implement download button in gallery
- Add file type selection
- Compress images before download

Fixes #123
```

## Code Style

### Backend (JavaScript/Node.js)
- Use ES6+ syntax
- Follow Express best practices
- Use consistent indentation (2 spaces)
- Add JSDoc comments for functions

### Frontend (React)
- Use functional components
- Use hooks for state management
- Follow React best practices
- Add PropTypes or TypeScript
- Keep components focused and reusable

## Testing

- Write tests for new features
- Ensure existing tests pass
- Aim for >80% code coverage

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## Documentation

- Update README if needed
- Add comments for complex logic
- Document new API endpoints
- Update deployment guide if necessary

## Pull Request Process

1. **Update documentation** (README, DEPLOYMENT.md, etc.)
2. **Add tests** for new features
3. **Ensure code style** compliance
4. **Keep commits clean** and organized
5. **Provide clear PR description**
6. **Link related issues**
7. **Request review** from maintainers

## PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Fixes #123

## Testing
Describe testing performed

## Screenshots (if applicable)
```

## Reporting Issues

### Bug Reports
Include:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Screenshots/logs

### Feature Requests
Include:
- Clear description of feature
- Use case and benefit
- Possible implementation
- Example usage

## Areas for Contribution

### High Priority
- Bug fixes
- Performance improvements
- Documentation improvements
- Test coverage

### Welcome Contributions
- New features
- UI/UX improvements
- Code refactoring
- DevOps improvements

### Request First
- Major architectural changes
- Large new features
- Breaking changes

## Development Workflow

1. **Create local branch** from `develop`
2. **Make changes** with frequent commits
3. **Write/update tests**
4. **Update documentation**
5. **Create PR** with detailed description
6. **Address feedback** from review
7. **Merge** when approved

## Questions?

- Open an issue with question tag
- Email: dev@promptpix.com
- Check existing discussions

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Project website

Thank you for contributing to PromptPix!
