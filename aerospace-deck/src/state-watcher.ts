import { EventEmitter } from "events";
import * as fs from "fs";
import type { AerospaceState } from "./types";

const DEBOUNCE_MS = 50;
const REFRESH_INTERVAL_MS = 30_000;

export class StateWatcher extends EventEmitter {
  private lastState: AerospaceState | null = null;
  private debounceTimer: NodeJS.Timeout | null = null;
  private refreshInterval: NodeJS.Timeout | null = null;
  private fsWatcher: fs.FSWatcher | null = null;

  constructor(private readonly stateFile: string) {
    super();
    this.lastState = this.readState();
    this.startWatch();
    this.startPeriodicRefresh();
  }

  getLastState(): AerospaceState | null {
    return this.lastState;
  }

  private readState(): AerospaceState | null {
    if (!fs.existsSync(this.stateFile)) return null;
    try {
      const raw = fs.readFileSync(this.stateFile, "utf-8");
      return JSON.parse(raw) as AerospaceState;
    } catch {
      return null;
    }
  }

  private startWatch(): void {
    try {
      this.fsWatcher = fs.watch(
        this.stateFile,
        { persistent: false },
        (event) => {
          if (event !== "change") return;
          if (this.debounceTimer) clearTimeout(this.debounceTimer);
          this.debounceTimer = setTimeout(() => this.onFileChange(), DEBOUNCE_MS);
        }
      );
    } catch {
      setTimeout(() => this.startWatch(), 5_000);
    }
  }

  private startPeriodicRefresh(): void {
    this.refreshInterval = setInterval(() => this.onFileChange(), REFRESH_INTERVAL_MS);
    this.refreshInterval.unref();
  }

  private onFileChange(): void {
    const state = this.readState();
    if (!state) return;
    this.lastState = state;
    this.emit("state", state);
  }

  destroy(): void {
    this.fsWatcher?.close();
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    if (this.refreshInterval) clearInterval(this.refreshInterval);
    this.removeAllListeners();
  }
}
