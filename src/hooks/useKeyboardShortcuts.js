import { useEffect } from "react";

export const useKeyboardShortcuts = ({
  portfolioMode,
  toggleSearch,
  toggleStart,
  openApp,
  closeActiveWindow,
  toggleMinimizeAll,
  closeOverlays,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore shortcut keypresses inside input fields or textareas unless it's Escape
      const targetTag = e.target.tagName;
      const isInput = targetTag === "INPUT" || targetTag === "TEXTAREA" || e.target.isContentEditable;

      if (e.key === "Escape") {
        if (closeOverlays) closeOverlays();
        return;
      }

      if (isInput) return;

      const isMac = portfolioMode === "mac";
      const metaOrCtrl = e.metaKey || e.ctrlKey;

      if (isMac) {
        // Spotlight Search: Cmd/Ctrl + Space
        if (metaOrCtrl && e.code === "Space") {
          e.preventDefault();
          if (toggleSearch) toggleSearch();
          return;
        }

        // Close window: Cmd/Ctrl + W
        if (metaOrCtrl && (e.key === "w" || e.key === "W")) {
          e.preventDefault();
          if (closeActiveWindow) closeActiveWindow();
          return;
        }

        // Minimize window: Cmd/Ctrl + M
        if (metaOrCtrl && (e.key === "m" || e.key === "M")) {
          e.preventDefault();
          if (closeActiveWindow) closeActiveWindow();
          return;
        }

        // Settings: Cmd/Ctrl + ,
        if (metaOrCtrl && e.key === ",") {
          e.preventDefault();
          if (openApp) openApp("settings");
          return;
        }
      } else {
        // Windows Shortcuts
        // Search: Win or Ctrl+K or Win+S
        if ((metaOrCtrl && (e.key === "k" || e.key === "K" || e.key === "s" || e.key === "S")) || e.key === "Meta") {
          if (e.key !== "Meta") e.preventDefault();
          if (toggleSearch) toggleSearch();
          return;
        }

        // Show Desktop: Win + D
        if (e.metaKey && (e.key === "d" || e.key === "D")) {
          e.preventDefault();
          if (toggleMinimizeAll) toggleMinimizeAll();
          return;
        }

        // File Explorer: Win + E
        if (e.metaKey && (e.key === "e" || e.key === "E")) {
          e.preventDefault();
          if (openApp) openApp("explorer");
          return;
        }

        // Settings: Win + I
        if (e.metaKey && (e.key === "i" || e.key === "I")) {
          e.preventDefault();
          if (openApp) openApp("settings");
          return;
        }

        // Alt + F4: Close active window
        if (e.altKey && e.key === "F4") {
          e.preventDefault();
          if (closeActiveWindow) closeActiveWindow();
          return;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    portfolioMode,
    toggleSearch,
    toggleStart,
    openApp,
    closeActiveWindow,
    toggleMinimizeAll,
    closeOverlays,
  ]);
};

export default useKeyboardShortcuts;
