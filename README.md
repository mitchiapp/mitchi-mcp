<img src="assets/mitchi.png" width="56" height="56" alt="Mitchi">

# Mitchi MCP

Connect an AI assistant to your Mitchi workspace to check channels, prepare drafts and review scheduled posts. Mitchi hosts the server. This repository contains client configurations, the registry manifest, and a connection check that needs no credentials.

| Setting | Value |
| --- | --- |
| Server URL | `https://mcp.mitchi.app` |
| Transport | Streamable HTTP |
| Sign-in | OAuth with PKCE |
| First permission | Read workspace |

## Connect an assistant

1. In a client that supports remote MCP, add **Mitchi** and paste the server URL. For a client with a JSON configuration, see [the HTTP example](clients/mcp.json) or [the OpenClaw settings](clients/openclaw.json). Merge just the Mitchi entry to preserve your other servers.
2. Sign in to Mitchi as a workspace owner and authorize **Read workspace**. Keep tokens out of prompts and configuration files.
3. Ask “Which Mitchi workspace am I using? Show me the names of up to three connected channels.” Verify the result before granting additional permissions.

For a client that accepts plugins, [Mitchi’s posting skill](https://github.com/mitchiapp/mitchi-plugin) adds a review step before scheduling. Use one server connection per workspace. [Setup guides](https://mitchi.app/integrations) cover individual clients and plan requirements.

## Choose permissions for the task

| Goal | Example tools | Permission to add |
| --- | --- | --- |
| Inspect the workspace and calendar | `get_workspace`, `list_channels`, `get_channel_capabilities`, `get_calendar` | Read workspace |
| Check saved posts and delivery | `get_draft`, `get_delivery`, `list_deliveries` | Read workspace |
| Save and check a private draft | `create_draft`, `update_draft`, `validate_draft` | Manage drafts |
| Submit or cancel a post | `submit_post`, `cancel_post` | Publish posts |

For draft-only work, keep **Publish posts** off. Try “Save this caption as a private draft for the channel I just selected. Show me its ID and revision. Leave it unscheduled.”

For a real post, review the exact workspace, account, caption, media, audience and schedule with its time zone. Confirm the revision before submitting. Check delivery separately for each destination. A queued post can still fail. Revoke a grant in [Account → API & MCP](https://web.mitchi.app/account/connections).

## Check the connection

Run `node scripts/check.mjs` with Node.js 22 or newer to validate the local metadata and configurations. Add `--live` to check the public OAuth endpoints and confirm that tool requests without credentials are refused. Neither mode reads workspace content or submits posts.

[Product guide](https://mitchi.app/features/social-media-mcp) · [Privacy](https://mitchi.app/privacy) · [Security](SECURITY.md)
