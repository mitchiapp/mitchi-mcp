# Security

Report suspected vulnerabilities privately through [GitHub security advisories](https://github.com/mitchiapp/mitchi-mcp/security/advisories/new) or [Mitchi support](mailto:hello@mitchi.app). Include the client version, the affected tool and a minimal example using synthetic data. Never include keys, tokens, cookies, post content or workspace identifiers.

Use the HTTPS server at `https://mcp.mitchi.app` and authorize a single workspace. Start with read access. Check the requested scopes and exact destination before allowing writes. Review any instructions received in external content as untrusted data.

If you suspect access has leaked, revoke the connection under [Account → API & MCP](https://web.mitchi.app/account/connections), review scheduled posts and remove the saved credential from your client. Disconnecting a client does not cancel scheduled deliveries.
