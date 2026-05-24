#!/usr/bin/env python3
import json
import subprocess
import sys

STATE_FILE = "/tmp/aerospace-deck-state.json"


def run(cmd: list[str]) -> str | None:
    result = subprocess.run(cmd, capture_output=True, text=True)
    return result.stdout.strip() if result.returncode == 0 else None


def main() -> None:
    focused = run(["aerospace", "list-workspaces", "--focused"]) or ""

    ws_output = run(["aerospace", "list-workspaces", "--all"])
    if not ws_output:
        sys.exit(0)

    workspaces: dict[str, list[dict]] = {}
    for ws in ws_output.splitlines():
        ws = ws.strip()
        if not ws:
            continue
        win_output = run(["aerospace", "list-windows", "--workspace", ws, "--json"])
        try:
            windows = json.loads(win_output or "[]")
        except json.JSONDecodeError:
            windows = []
        workspaces[ws] = [
            {"appName": w.get("app-name", ""), "bundleId": w.get("app-bundle-id", "")}
            for w in windows
        ]

    state = {"focusedWorkspace": focused, "workspaces": workspaces}

    with open(STATE_FILE, "w") as f:
        json.dump(state, f)


if __name__ == "__main__":
    try:
        main()
    except Exception:
        sys.exit(0)