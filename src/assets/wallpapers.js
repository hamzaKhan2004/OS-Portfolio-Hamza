// Wallpapers configuration for both macOS and Windows 11.
// Supports both dynamic gradient wallpapers and high quality ambient wallpapers.
export const wallpapers = [
  {
    id: "default",
    label: "OS Default",
    category: "system",
    css: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
  },
  {
    id: "win-bloom-dark",
    label: "Windows Bloom Dark",
    category: "windows",
    css: "radial-gradient(circle at 50% 30%, #1e3a8a 0%, #0f172a 50%, #030712 100%)",
  },
  {
    id: "win-bloom-light",
    label: "Windows Bloom Light",
    category: "windows",
    css: "radial-gradient(circle at 50% 30%, #bfdbfe 0%, #60a5fa 40%, #1e40af 100%)",
  },
  {
    id: "mac-sequoia-dark",
    label: "macOS Sequoia Dark",
    category: "mac",
    css: "linear-gradient(135deg, #4c1d95 0%, #1e1b4b 40%, #0f172a 100%)",
  },
  {
    id: "mac-sonoma-light",
    label: "macOS Sonoma Light",
    category: "mac",
    css: "linear-gradient(135deg, #fb923c 0%, #f43f5e 40%, #8b5cf6 100%)",
  },
  {
    id: "dusk",
    label: "Sunset Dusk",
    category: "abstract",
    css: "linear-gradient(135deg, #2b1055 0%, #7597de 60%, #f7b267 100%)",
  },
  {
    id: "ocean",
    label: "Deep Ocean",
    category: "nature",
    css: "linear-gradient(135deg, #03122b 0%, #0c4a6e 45%, #0891b2 100%)",
  },
  {
    id: "forest",
    label: "Emerald Forest",
    category: "nature",
    css: "linear-gradient(135deg, #0b1f13 0%, #1f5136 55%, #4a9d6e 100%)",
  },
  {
    id: "midnight",
    label: "Midnight Nebula",
    category: "space",
    css: "linear-gradient(135deg, #0b0b24 0%, #291e56 50%, #5b3aa0 100%)",
  },
  {
    id: "slate",
    label: "Minimal Slate",
    category: "abstract",
    css: "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #334155 100%)",
  },
];

export const getWallpaper = (id) => wallpapers.find((w) => w.id === id) || wallpapers[0];

export default wallpapers;
