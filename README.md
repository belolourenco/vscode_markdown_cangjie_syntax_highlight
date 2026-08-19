# Cangjie highlighting in Markdown

VS Code / Cursor only apply a language grammar to Markdown fenced blocks if an extension **injects** that grammar into Markdown. The official Cangjie extension highlights `*.cj` files, but it does not do that injection.

This extension fills the gap. After install, blocks like the following are highlighted with the same Cangjie grammar used for `.cj` files:

````markdown
```cangjie
let x = 42
```
````

`cj` is accepted as an alias (` ```cj `). Highlighting of the fence body is delegated to `source.cj`; this project does not reimplement Cangjie syntax.

## Prerequisites

- VS Code or Cursor (desktop or remote).
- The **Cangjie** language extension (`ide-innovation-lab.cangjie`), already installed. Without it, fences stay unhighlighted.

This extension does **not** colorize the Markdown preview pane (that uses highlight.js, not TextMate). It only affects the editor.

## Build a `.vsix`

From this directory:

```bash
chmod +x scripts/package.sh
./scripts/package.sh
```

That writes `cangjie-markdown-0.0.1.vsix` in the project root.

- If Node.js and `npx` work, the script uses `@vscode/vsce`.
- Otherwise it falls back to `python3 scripts/package.py` (Python 3 only; no npm).

Equivalent npm flow, if you prefer:

```bash
npm install
npm run package
```

## Install on another VS Code / Cursor instance

Copy `cangjie-markdown-0.0.1.vsix` to the machine, then pick one:

**Command Palette**

1. Command Palette → **Extensions: Install from VSIX...**
2. Select the `.vsix`.
3. Reload the window.

**CLI (local VS Code)**

```bash
code --install-extension /path/to/cangjie-markdown-0.0.1.vsix
```

Use `cursor` instead of `code` if that is the editor.

**CLI (VS Code Remote / vscode-server)**

```bash
# path may differ; use the code-server that belongs to that remote
~/.vscode-server/bin/<commit>/bin/remote-cli/code --install-extension /path/to/cangjie-markdown-0.0.1.vsix
```

Installing via CLI updates `extensions.json`. Dropping the unpacked folder into `~/.vscode-server/extensions` is **not** enough on current VS Code.

Reload the window after install.

## Check that it worked

Open `sample.md` (or any `.md` file with a ` ```cangjie ` fence). Put the cursor on `let` and run **Developer: Inspect Editor Tokens and Scopes**. You should see `meta.embedded.block.cangjie` and Cangjie/`source.cj` scopes, not only:

```
markup.fenced_code.block.markdown
text.html.markdown
```

If you only see those two scopes, the injection did not load: confirm this extension and `ide-innovation-lab.cangjie` are both enabled, then reload again.
