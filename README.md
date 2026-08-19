# Cangjie Markdown Code Blocks

A VS Code / Cursor extension that syntax-highlights Cangjie inside Markdown fenced code blocks, in both the editor and the Markdown preview.

````markdown
```cangjie
let x = 42
```
````

`cangjie` and `cj` are both accepted as the fence language.

## Requirements

- VS Code or Cursor 1.70 or newer.
- The Cangjie extension (`ide-innovation-lab.cangjie`) for editor highlighting. The preview does not need it.

## Install

Grab or build a `.vsix` (see below), then either run **Extensions: Install from VSIX...** from the Command Palette, or:

```bash
code --install-extension cangjie-markdown-0.1.0.vsix
```

Use `cursor` instead of `code` for Cursor. On a remote workspace, install it on the remote, using that host's CLI:

```bash
~/.vscode-server/bin/<commit>/bin/remote-cli/code --install-extension cangjie-markdown-0.1.0.vsix
```

Reload the window afterwards.

Install through one of these paths rather than copying the unpacked folder into the extensions directory — current VS Code treats `extensions.json` in that directory as the authoritative list and ignores folders missing from it.

## Build

Requires Node.js 20 or newer.

```bash
./scripts/package.sh
```

This installs dependencies, bundles the sources into `dist/extension.js`, runs the tests, and writes `cangjie-markdown-<version>.vsix`.

The equivalent npm commands are `npm install && npm run package`, and `npm test` runs the tests alone.

If npm is unavailable, `python3 scripts/package.py` builds a `.vsix` using only the standard library. It cannot produce `dist/extension.js`, so unless that file was already built the result covers the editor only, and the script warns when that happens.

## Troubleshooting

Open `sample.md` to check both panes.

If the **editor** does not highlight, place the cursor inside a Cangjie fence and run **Developer: Inspect Editor Tokens and Scopes**. You should see `meta.embedded.block.cangjie` along with `source.cj` scopes. Seeing only `markup.fenced_code.block.markdown` and `text.html.markdown` means the grammar injection did not load — check that this extension and the Cangjie extension are both enabled, then reload.

If the **preview** does not highlight, confirm `dist/extension.js` was included in the installed `.vsix`, and check the extension host log for a plugin load error.

## Development

| Path | Purpose |
| --- | --- |
| `syntaxes/markdown-cangjie.tmLanguage.json` | Editor grammar injected into Markdown |
| `src/cangjie.js` | highlight.js language definition used by the preview |
| `src/extension.js` | Extension entry point |
| `test/highlight.test.js` | Tests for emitted classes and fence matching |
| `scripts/package.sh` | Build and package entry point |
| `scripts/package.py` | Dependency-free `.vsix` packager |

`docs/design.md` covers how the two highlighting paths work and why the extension is built this way.

## License

MIT
