import React, { useContext, useRef } from "react";
import Nav from "./Nav";
import Dock from "./Dock";
import DesktopWidgets from "./widgets/DesktopWidgets";
import { CreateWindowContext } from "../context/WindowContext";
import { appRegistry } from "../assets/appRegistry";
import { FaGlobe, FaFolder, FaCog, FaBriefcase } from "react-icons/fa";
import "./mac-desktop.scss";

const macApps = [
  { key: "github", label: "GitHub", iconSrc: "/doc-icons/github.svg", icon: "GH" },
  { key: "resume", label: "Resume", iconSrc: "/doc-icons/pdf.svg", icon: "CV" },
  { key: "spotify", label: "Spotify", iconSrc: "/doc-icons/spotify.svg", icon: "♫" },
  { key: "note", label: "About Me", iconSrc: "/doc-icons/note.svg", icon: "N" },
  { key: "cli", label: "Terminal", iconSrc: "/doc-icons/cli.svg", icon: ">_" },
  { key: "browser", label: "Safari", reactIcon: <FaGlobe /> },
  { key: "explorer", label: "Finder", reactIcon: <FaFolder /> },
  { key: "hire", label: "Hire Me", reactIcon: <FaBriefcase /> },
  { key: "settings", label: "Settings", reactIcon: <FaCog /> },
];

const AppIcon = ({ app }) => {
  if (app.iconSrc) return <img src={app.iconSrc} alt={app.label} />;
  if (app.reactIcon) return app.reactIcon;
  return <span>{app.icon}</span>;
};

const MacDesktop = () => {
  const { openApp, desktopPositions, updateDesktopPosition } = useContext(CreateWindowContext);
  const shellRef = useRef(null);
  const dragItemRef = useRef(null);
  const isDraggingRef = useRef(false);

  const handleMouseDown = (e, key) => {
    isDraggingRef.current = false;
    dragItemRef.current = { key, startX: e.clientX, startY: e.clientY };

    const handleMouseMove = (moveEvent) => {
      const dx = Math.abs(moveEvent.clientX - dragItemRef.current.startX);
      const dy = Math.abs(moveEvent.clientY - dragItemRef.current.startY);
      if (dx > 5 || dy > 5) {
        isDraggingRef.current = true;
      }
      if (isDraggingRef.current) {
        const shellBounds = shellRef.current?.getBoundingClientRect();
        if (shellBounds) {
          const x = Math.max(10, Math.min(shellBounds.width - 90, moveEvent.clientX - 45));
          const y = Math.max(40, Math.min(shellBounds.height - 130, moveEvent.clientY - 45));
          updateDesktopPosition(`mac-${key}`, { x, y });
        }
      }
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <div ref={shellRef} className="mac-shell">
      <Nav />
      <DesktopWidgets />

      {/* Draggable macOS Desktop Icons */}
      <div className="mac-desktop-icons">
        {macApps.map((app) => {
          const savedPos = desktopPositions[`mac-${app.key}`];
          const posStyle = savedPos
            ? { position: "absolute", left: `${savedPos.x}px`, top: `${savedPos.y}px` }
            : undefined;

          return (
            <div
              key={app.key}
              className="mac-icon-wrapper"
              style={posStyle}
              onMouseDown={(e) => handleMouseDown(e, app.key)}
              onDoubleClick={() => openApp(app.key)}
            >
              <button className="mac-desktop-icon" title={`Double-click to open ${app.label}`}>
                <span className={`mac-app-icon ${app.key}`}>
                  <AppIcon app={app} />
                </span>
                <span>{app.label}</span>
              </button>
            </div>
          );
        })}
      </div>

      <Dock />
    </div>
  );
};

export default MacDesktop;
