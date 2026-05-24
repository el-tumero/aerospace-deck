import { action, SingletonAction, WillAppearEvent } from "@elgato/streamdeck";
import { StateWatcher } from "../state-watcher";
import { buildButtonImage, buildButtonTitle } from "../renderer";
import type { AerospaceState, WorkspaceSettings } from "../types";

const STATE_FILE = "/tmp/aerospace-deck-state.json";

@action({ UUID: "com.tumer.aerospace-deck.workspace" })
export class WorkspaceAction extends SingletonAction<WorkspaceSettings> {
  private readonly watcher = new StateWatcher(STATE_FILE);

  constructor() {
    super();
    this.watcher.on("state", (state: AerospaceState) => {
      this.renderAll(state);
    });
  }

  override async onWillAppear(ev: WillAppearEvent<WorkspaceSettings>): Promise<void> {
    const state = this.watcher.getLastState();
    if (!state) return;
    const ws = ev.payload.settings.workspace ?? "1";
    await this.renderButton(ev.action, ws, state);
  }

  private async renderAll(state: AerospaceState): Promise<void> {
    for (const act of this.actions) {
      const settings = await act.getSettings<WorkspaceSettings>();
      const ws = settings.workspace ?? "1";
      await this.renderButton(act, ws, state);
    }
  }

  private async renderButton(
    act: { setImage(img: string): Promise<void>; setTitle(t: string): Promise<void> },
    workspace: string,
    state: AerospaceState
  ): Promise<void> {
    const apps = state.workspaces[workspace] ?? [];
    const isActive = state.focusedWorkspace === workspace;
    await act.setImage(buildButtonImage(isActive));
    await act.setTitle(buildButtonTitle(apps));
  }
}
