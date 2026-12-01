# Figma Community listing

Everything needed to publish the plugin (Plugins → Manage plugins → ⋯ → Publish).

## Media
- **Icon (128×128):** `assets/icon-128.png`
- **Cover / thumbnail (1920×960):** `assets/cover-1920x960.png`

## Name
Figma Forge

## Tagline
Design-grade Figma from your AI agent: layouts, tokens, variants and Smart Animate prototypes.

## Category
Design tools

## Description

Figma Forge connects Claude Code, Cursor or any MCP-compatible AI agent to Figma, so it can design the way a senior product designer works instead of placing rectangles one by one.

**What your agent can do with it**
• Build complete auto-layout screens in a single call
• Use any installed font, with real line height, tracking and text styles
• Apply linear and radial gradients, layered shadows and background blur
• Create paint, text and effect styles, plus variables with modes (design tokens)
• Create components, variant sets and instances
• Wire prototypes with Smart Animate, hover and press states, timers, scroll-to and custom cubic-bezier easing
• Run any Figma Plugin API code for everything else

**How it works**
This plugin is the Figma side of an open-source MCP server. Install the server and the local relay from GitHub, run the plugin, press Connect and give the channel code to your agent.

Setup guide and examples: https://github.com/TBlopT/figma-forge-mcp

**Privacy**
No telemetry. The plugin only talks to a relay running on your own machine (127.0.0.1). Nothing is sent to external servers.

Open source (MIT). Based on cursor-talk-to-figma-mcp by Sonny Lazuardi.

## Tags
ai, mcp, claude, cursor, automation, design system, design tokens, variables, prototyping, smart animate, auto layout, developer tools

## Support contact
https://github.com/TBlopT/figma-forge-mcp/issues

## Network access
- Domain: `ws://localhost:3055`
- Reason: Connects only to the local Figma Forge relay running on the user's machine. No external network requests.

## Data security questions
- Does the plugin collect or store user data? **No.**
- Does it send data to third parties? **No.** It only communicates with a relay on localhost.
- Does it require sign-in or an account? **No.**
