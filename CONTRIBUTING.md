# Contributing to StudyCraft Neo

Thank you for your interest in contributing to **StudyCraft Neo**! Because the app is designed to run completely offline from a single `index.html` file, please follow these guidelines to keep it fast, reliable, and easy to use.

## How You Can Help

- **Report bugs**: Share clear steps to reproduce, your browser/device (desktop or mobile), and what you expected to happen.
- **Suggest features**: Open an issue describing the problem and how your idea helps students or teachers (Classes 1 to 8).
- **Add or improve quizzes**: Submit accurate, age-appropriate multiple-choice questions with short explanations.
- **Improve UI/UX**: Enhance accessibility, mobile layout usability, or SVG avatar customization options.

## Development Workflow

1. **Fork** the repository and clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
   ```
2. **Create a feature branch**:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Make your changes** in `index.html` (and update documentation if needed).
4. **Test locally**:
   - Open `index.html` directly in a browser (offline check).
   - Verify mobile responsiveness (narrow viewport ~375px wide) and desktop layout.
   - Check that `localStorage` data persists after refreshing the page.
   - Test Student, Teacher, and Admin flows (including Demo Mode return via `Ctrl + A` on desktop and 5-tap / long-press on the logo on touch screens).
5. **Commit and push**:
   ```bash
   git add .
   git commit -m "feat: concise description of your change"
   git push origin feat/your-feature-name
   ```
6. **Open a Pull Request** describing what changed, why, and how you tested it.

## Project Guidelines

- **Zero External Dependencies**: Do not add CDN links, external fonts, third-party JavaScript libraries, or remote image URLs inside `index.html`. Everything must work offline.
- **Single-File Architecture**: Keep all application styles inside `<style>`, inline SVGs in markup/JS, and logic inside `<script>` in `index.html`.
- **Clean Layout**: Keep the borderless, full-screen responsive layout clean on phones and desktops without unnecessary horizontal scrolling.
- **Safe Rendering**: Always escape user-supplied strings with `esc()` before inserting into HTML, and validate external website URLs with `safeUrl()`.
- **No Blocking Browser Dialogs**: Avoid `window.alert()`, `window.confirm()`, and `window.prompt()` — use inline notices and confirmation controls instead.
- **Stealth & Pure Demo Experience**:
  - Do not add Admin links, tabs, or credential hints on the login screen.
  - Keep Teacher Demo Mode and Student Demo Mode free of Admin bars, badges, buttons, or toast notifications.
- **No Sound Toggles**: Keep the app free of sound on/off buttons.
- **Backward Compatibility**: When modifying the `localStorage` schema, safely handle older saved states in `loadState()` so existing users do not lose data.

## Pull Request Checklist

- [ ] Works by opening `index.html` directly with no internet connection.
- [ ] Zero console errors or warnings.
- [ ] Inline JavaScript parses cleanly (`node -e` or browser DevTools).
- [ ] Tested on both desktop and mobile viewport sizes.
- [ ] User inputs are escaped and URLs validated.
- [ ] Documentation (`README.md`) updated if user-facing behavior changed.

## Code of Conduct

Be kind, constructive, and respectful in all discussions, issues, and code reviews.
