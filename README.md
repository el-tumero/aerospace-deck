# AeroSpace Deck

Stream Deck plugin that displays [AeroSpace](https://github.com/nikitabobko/AeroSpace) workspace state on Stream Deck buttons — shows active workspace highlight and open app names per workspace.

## How it works

1. **Bridge script** (`scripts/aerospace-deck-bridge.py`) — run by AeroSpace on workspace/window changes, queries `aerospace` CLI, writes state to `/tmp/aerospace-deck-state.json`
2. **Plugin** (`aerospace-deck/`) — watches the state file via `fs.watch`, re-renders buttons on change

## Prerequisites

- macOS with [AeroSpace](https://github.com/nikitabobko/AeroSpace) installed
- [Stream Deck](https://www.elgato.com/software-overview) desktop app
- Node.js 20+
- Python 3

## Setup

### 1. Build and install the plugin

```sh
cd aerospace-deck
npm install
npm run build
streamdeck install com.tumer.aerospace-deck.sdPlugin
```

### 2. Configure AeroSpace

Add to your `~/.config/aerospace/aerospace.toml` (replace paths with actual values):

```toml
exec-on-workspace-change = [
    '/path/to/python3',
    '/path/to/scripts/aerospace-deck-bridge.py',
]

[[on-window-detected]]
run = 'exec-and-forget /path/to/python3 /path/to/scripts/aerospace-deck-bridge.py'
```

Find your Python path with `which python3`.

### 3. Add actions to Stream Deck

1. Open Stream Deck app
2. Find **AeroSpace Deck** category in the action list
3. Drag **Workspace** actions onto buttons
4. In each button's property inspector, set the workspace name (e.g. `1`, `2`, `A`)

## Development

```sh
cd aerospace-deck
npm run watch   # builds on save + restarts plugin
```

Logs are written to `com.tumer.aerospace-deck.sdPlugin/logs/`.
