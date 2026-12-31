import type { StatusBarStyle } from "expo-status-bar";

/**
 * Picks the status bar icon colour that contrasts with the background behind it:
 * dark icons on a light background, light icons on a dark background.
 *
 * Accepts a hex colour such as "#FFFFFF" or "#FFF".
 */
export function statusBarStyleFor(backgroundColor: string): StatusBarStyle {
  const hex = backgroundColor.replace("#", "");

  // Turn #RGB into #RRGGBB so the slices below always line up.
  const full =
    hex.length === 3
      ? hex
          .split("")
          .map((char) => char + char)
          .join("")
      : hex;

  if (full.length !== 6) {
    return "dark";
  }

  const red = parseInt(full.slice(0, 2), 16);
  const green = parseInt(full.slice(2, 4), 16);
  const blue = parseInt(full.slice(4, 6), 16);

  // Perceived brightness: 0 is black, 255 is white.
  const brightness = 0.299 * red + 0.587 * green + 0.114 * blue;

  return brightness > 128 ? "dark" : "light";
}
