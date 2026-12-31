# Unload Tab Shortcut

A [Sine](https://github.com/CosmoCreeper/Sine) mod for [Zen Browser](https://zen-browser.app/) that unloads the current tab with a keyboard shortcut.

It uses Zen's own unload behavior, the same as right-clicking a tab and choosing **Unload**. The tab is freed from memory and you land on Zen's empty page. It doesn't jump to another tab or wake up a sleeping one.

## Shortcut

The default shortcut is:

| Platform        | Shortcut           |
| --------------- | ------------------ |
| Windows / Linux | `Ctrl + Shift + U` |
| macOS           | `Cmd + Shift + U`  |

### Changing the shortcut

Open **Settings → Sine Mods**, find **Unload Tab Shortcut**, and edit the shortcut field. Changes apply immediately, no restart needed.

Write the shortcut as keys joined with `+` (case doesn't matter):

- `Accel` is Cmd on macOS and Ctrl on Windows/Linux
- Modifiers: `Ctrl`, `Shift`, `Alt` (or `Option`), `Meta` (or `Cmd` / `Super`)
- Key: a letter, a digit, or a named key such as `F5` or `ArrowLeft`

Examples: `Accel+Shift+U`, `Ctrl+Alt+W`, `Alt+Shift+K`.

The shortcut must include at least one of Ctrl, Alt or Meta. If it doesn't, or can't be read, the default is used.

## Installation

1. Install [Sine](https://github.com/CosmoCreeper/Sine) if you haven't already.
2. In Zen, open **Settings → Sine Mods**, open Sine's settings, and turn on installing JS from unofficial sources. This is a JavaScript mod.
3. Paste `yyIntsuki/zen-tab-unloader-shortcut` into the box under the marketplace.
4. Restart Zen when Sine asks.

If the shortcut doesn't work after restarting, open `about:support`, click **Clear startup cache**, and restart Zen again.

## How it works

The mod listens for the shortcut in the browser window and calls Firefox's `gBrowser.explicitUnloadTabs()` on the selected tab. Zen hooks this function, so you get the same result as the native **Unload** menu item.

## Troubleshooting

- **Nothing happens:** another shortcut may be using the same keys. Check **Settings → Keyboard Shortcuts** for anything bound to the same keys, or change this mod's shortcut as described above.
- **It stopped working after a Zen update:** clear the startup cache as described above. If it still fails, please open an issue and include your Zen version.

## Compatibility

- Zen Browser with Sine installed
- Windows, macOS, and Linux
