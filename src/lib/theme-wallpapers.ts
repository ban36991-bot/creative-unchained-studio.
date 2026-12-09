import type { AppearanceMode, ThemeId } from "@/lib/appearance";

export type WallpaperTime = "day" | "sunset" | "night";

type WallpaperScene = {
  scene: string;
  title: string;
  originalTime: WallpaperTime;
  sourcePage: string;
};

/**
 * Anime visual-novel backgrounds from AniBG.
 * AniBG permits direct hotlinking and free personal/commercial use.
 * The images are deliberately hotlinked rather than redistributed in this repository.
 */
export const THEME_WALLPAPERS: Record<ThemeId, WallpaperScene> = {
  y2k: {
    scene: "bg-124",
    title: "Pixel gamer bedroom",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/bedroom/",
  },
  "y2k-night": {
    scene: "bg-169",
    title: "90s apartment room",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/bedroom/",
  },
  vaporwave: {
    scene: "bg-472",
    title: "Train over the sea with rose and violet sunset",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/train-interior/",
  },
  arcade: {
    scene: "bg-200",
    title: "Pixel game arcade with cabinets and claw machines",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/arcade/",
  },
  terminal: {
    scene: "bg-271",
    title: "Retro living room with CRT television",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/living-room/",
  },
  vinyl: {
    scene: "bg-022",
    title: "Bedroom with guitar and shelf of records",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/bedroom/",
  },
  silver: {
    scene: "bg-129",
    title: "Pixel rooftop with town lights",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/rooftop/",
  },
  urban: {
    scene: "bg-027",
    title: "Covered shopping arcade",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/city-street/",
  },
  cloud: {
    scene: "bg-464",
    title: "Sea of clouds at sunrise",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/sky/",
  },
  anime: {
    scene: "bg-449",
    title: "Blossom railway crossing",
    originalTime: "day",
    sourcePage: "https://anibg.com/backgrounds/cherry-blossom/",
  },
  scrapbook: {
    scene: "bg-164",
    title: "Painterly study desk piled with books",
    originalTime: "day",
    sourcePage: "https://anibg.com/backgrounds/study/",
  },
  angelic: {
    scene: "bg-302",
    title: "Sea cliff cloudscape with silver clouds",
    originalTime: "day",
    sourcePage: "https://anibg.com/backgrounds/sky/",
  },
  peach: {
    scene: "bg-116",
    title: "Blossom park path with pink petals",
    originalTime: "day",
    sourcePage: "https://anibg.com/backgrounds/cherry-blossom/",
  },
  celestial: {
    scene: "bg-095",
    title: "Full moon and Milky Way night sky",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/sky/",
  },
  cafe: {
    scene: "bg-457",
    title: "Rainy coffee house booth",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/cafe/",
  },
  rain: {
    scene: "bg-415",
    title: "Rainy school corridor",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/school-hallway/",
  },
  forest: {
    scene: "bg-187",
    title: "Sun rays through cedars onto mossy clearing",
    originalTime: "day",
    sourcePage: "https://anibg.com/backgrounds/forest/",
  },
  cinematic: {
    scene: "bg-237",
    title: "Wet city crossing between lit towers",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/city-street/",
  },
  glass: {
    scene: "bg-412",
    title: "Seaside glass library",
    originalTime: "day",
    sourcePage: "https://anibg.com/backgrounds/library/",
  },
  ocean: {
    scene: "bg-399",
    title: "Dark sea with moonlight and lighthouse",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/coast/",
  },
  cyberpunk: {
    scene: "bg-346",
    title: "Rainy futuristic alley",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/cyberpunk-alley/",
  },
  messenger: {
    scene: "bg-462",
    title: "Rainy Sunday living room with paper lamp",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/living-room/",
  },
  editorial: {
    scene: "bg-411",
    title: "Timber gallery library",
    originalTime: "day",
    sourcePage: "https://anibg.com/backgrounds/library/",
  },
  original: {
    scene: "bg-452",
    title: "Bedroom at blue hour",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/bedroom/",
  },
  gothic: {
    scene: "bg-341",
    title: "Grand castle throne hall",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/castle/",
  },
  bloody: {
    scene: "bg-429",
    title: "Castle gatehouse drawbridge",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/castle/",
  },
  violet: {
    scene: "bg-380",
    title: "Starlight arcane archive",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/magic-library/",
  },
  christmas: {
    scene: "bg-437",
    title: "Snowy village shrine steps",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/snowy-village/",
  },
  carnival: {
    scene: "bg-369",
    title: "Riverbank festival terrace with lantern strings",
    originalTime: "night",
    sourcePage: "https://anibg.com/backgrounds/festival/",
  },
  june: {
    scene: "bg-423",
    title: "Festival plaza with red-and-white bunting",
    originalTime: "sunset",
    sourcePage: "https://anibg.com/backgrounds/festival/",
  },
};

export function getThemeWallpaperUrl(
  theme: ThemeId,
  mode: AppearanceMode,
  midnightMode = false,
): string {
  const scene = THEME_WALLPAPERS[theme] ?? THEME_WALLPAPERS.original;
  const time: WallpaperTime = midnightMode || mode === "dark"
    ? "night"
    : mode === "light"
      ? "day"
      : scene.originalTime;

  return `https://anibg.com/i/s/${scene.scene}/${time}-1920.jpg`;
}

export function getThemeWallpaperInfo(theme: ThemeId) {
  return THEME_WALLPAPERS[theme] ?? THEME_WALLPAPERS.original;
}
