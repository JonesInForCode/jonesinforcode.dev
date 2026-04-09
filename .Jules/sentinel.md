## 2026-04-09 - [Secure Iframe Embeds]
**Vulnerability:** Iframes loading external, user-defined or third-party URLs (`project.url`) without a `sandbox` attribute.
**Learning:** Iframes displaying external URLs, especially for visual previews (like in a portfolio), can expose the parent application to risks like top-level navigation redirection, malicious popups, and unwanted form submissions if the embedded site is compromised or malicious.
**Prevention:** Always use the `sandbox` attribute on `<iframe>` tags when embedding external content. Use the principle of least privilege, e.g., `sandbox="allow-scripts allow-same-origin"` if scripts and origin context are needed for rendering, but avoid `allow-top-navigation` or `allow-popups` unless strictly necessary.
