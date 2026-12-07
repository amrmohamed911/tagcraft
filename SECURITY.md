# Security

## Authentication limitations

TagCraft is a static front end demo and does not provide secure authentication. Signup stores passwords in browser `localStorage` as plain text. Anyone able to run scripts in the same origin or access the browser profile can read them. Do not enter a reused or real password. Login and social provider buttons are demo-only.

Do not treat a public GitHub Pages deployment as a secure account service. Production authentication requires a backend or reputable identity provider, server-side password hashing, HTTPS, session protections, and a reviewed data handling design.

## Static hosting protections

The HTML pages set a restrictive Content Security Policy for a static app, block plugins, limit resource origins, and restrict form and base URLs. The login page currently requires an inline script, so `script-src` includes `unsafe-inline`; this reduces protection against script injection. The policy is delivered as a meta tag because GitHub Pages does not offer custom response headers. For a host that supports headers, configure CSP and other security headers there and remove inline scripts before tightening the policy.

## Reporting

Please do not publish credentials, tokens, or personal information in issues. Contact the repository owner privately to report a security concern.
