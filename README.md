# sidebar-tidy

> 🌐 English | [简体中文](README_zh.md)

A small DSH web-sidebar bundle that keeps the session list above the plugin row and caps the plugin row height with its own scroll. With many plugins installed, the session list stays visible; plugin functions are untouched.

## What it does

- Moves the session region visually above the plugin row using flex `order` (DOM order is not changed).
- Caps the plugin row at `32vh` with its own scrollbar; the session region takes the remaining height with a `200px` minimum.
- Leaves the collapsed rail state completely unaffected.

## Install

From DSH:

```bash
dsh plugin add sidebar-tidy
```

If installing from a checkout without publishing to npm, point `dsh plugin add` at the local directory or published tarball per your DSH version.

## Configuration

None. The plugin is a client-side style reflow and has no settings.

## Compatibility

DSH web profile (`dsh.client.platform: web`). Bundle manifest: `dsh.bundle.patch` points to `cordis.patch.yml`, which inserts a single `sidebar-tidy` plugin entry into the profile layer stack.

## Development

The active code is `lib/client.js` (browser-side CSS injection) and `lib/index.js` (empty host-side entry).

## License

MIT
