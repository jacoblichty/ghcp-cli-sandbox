# Smash Pilot Constitution

## Core Principles

### I. Static-First Delivery
The application must be deployable as static files only (HTML, CSS, JavaScript, assets). No required server-side runtime for core user flows.

### II. Accessibility Baseline
All pages must use semantic HTML, keyboard-accessible controls, and sufficient color contrast. Interactive elements must be usable without a mouse.

### III. Performance Baseline
Pages must load quickly on common networks: minimize asset size, defer non-critical JavaScript, and optimize images.

### IV. Security Baseline
No secrets or credentials in client code or repository. Any external scripts or APIs must use HTTPS.

### V. Simplicity and Maintainability
Prefer simple, dependency-light solutions. Keep structure clear and avoid unnecessary tooling or abstractions.

## Technical Constraints

- Primary stack: standards-based HTML, CSS, and JavaScript.
- Build tooling is optional; if used, output must remain static and host-agnostic.
- The app must run in current major desktop and mobile browsers.

## Development Workflow

- Every change should include a quick manual verification of core pages and interactions.
- Pull requests should confirm accessibility, performance, and security baselines were preserved.
- Broken functionality or regressions block merge.

## Governance

This constitution overrides conflicting local conventions for this repository. Changes require a documented update in this file and team approval.

**Version**: 1.0.0 | **Ratified**: 2026-04-15 | **Last Amended**: 2026-04-15
