# Contract: Static Delivery and Server Behavior

## Static Asset Contract
- Frontend build output must be plain static assets (HTML, CSS, JS, image/audio assets).
- Built assets must run on standards-compliant static hosts without backend gameplay logic.
- Asset URLs must be relative or configurable for host-agnostic deployment.

## Express Serving Contract
- Express server responsibility is limited to static file serving and fallback routing for entry HTML.
- No database connection, session persistence, or server-authoritative gameplay simulation is allowed.
- Any optional health endpoint must expose only non-sensitive runtime status.

## Security Contract
- No secrets, credentials, or tokens are embedded in frontend bundles.
- All external resource requests must use HTTPS.

## Browser Compatibility Contract
- Core loop, rendering, and input handling must function on current major desktop and mobile browsers.
- If a capability is unavailable, the UI must fail gracefully with a user-facing message.
