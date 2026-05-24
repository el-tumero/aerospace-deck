export interface AppInfo {
  appName: string;
  bundleId: string;
}

export interface AerospaceState {
  focusedWorkspace: string;
  workspaces: Record<string, AppInfo[]>;
}

export interface WorkspaceSettings {
  workspace?: string;
  [key: string]: string | undefined;
}
