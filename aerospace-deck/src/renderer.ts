import type { AppInfo } from "./types";

const HIGHLIGHT_COLOR = "#00BFFF";
const BG_COLOR = "#1a1a1a";
const BORDER_WIDTH = 3;
const MAX_APPS = 4;
const MAX_NAME_LEN = 10;

export function buildButtonImage(isActive: boolean): string {
  const border = isActive
    ? `<rect x="${BORDER_WIDTH / 2}" y="${BORDER_WIDTH / 2}" width="${72 - BORDER_WIDTH}" height="${72 - BORDER_WIDTH}" fill="none" stroke="${HIGHLIGHT_COLOR}" stroke-width="${BORDER_WIDTH}"/>`
    : "";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72">
    <rect width="72" height="72" fill="${BG_COLOR}"/>
    ${border}
  </svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export function buildButtonTitle(apps: AppInfo[]): string {
  if (apps.length === 0) return "";

  const overflow = apps.length - MAX_APPS;
  const visibleCount = overflow > 0 ? MAX_APPS - 1 : MAX_APPS;
  const visible = apps.slice(0, visibleCount);

  const lines = visible.map((a) =>
    a.appName.length > MAX_NAME_LEN
      ? a.appName.slice(0, MAX_NAME_LEN - 1) + "…"
      : a.appName
  );

  if (overflow > 0) lines.push(`+${apps.length - visibleCount}`);

  return lines.join("\n");
}
