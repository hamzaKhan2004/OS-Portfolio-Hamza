// Intent matcher & response data for Copilot (Windows) & Siri (macOS)
import { profile } from "../assets/profile";

export const defaultPrompts = [
  "What are your core skills?",
  "Show me your projects",
  "How can I contact you?",
  "Can I see your resume?",
  "How do I switch to Windows / macOS?",
];

export const getAIResponse = (query) => {
  const q = query.toLowerCase().trim();

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language")) {
    return {
      text: `Hamza specializes in modern frontend & full-stack development. Core stack includes: ${profile.skills.join(", ")}. He builds high-performance responsive web apps with pixel-accurate UI.`,
      action: { label: "View Skills File", app: "note" },
    };
  }

  if (q.includes("project") || q.includes("work") || q.includes("build") || q.includes("portfolio")) {
    return {
      text: "Hamza has built several featured applications including this React Dual-OS Portfolio, MERN E-Commerce Platforms, AI Assistant Dashboards, and Finance Trackers. Check out the GitHub Projects window!",
      action: { label: "Open GitHub Projects", app: "github" },
    };
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("experience") || q.includes("job")) {
    return {
      text: `Hamza Khan is a ${profile.role} with 3+ years of experience crafting interactive web applications. You can preview his full PDF resume directly inside the portfolio!`,
      action: { label: "Open Resume PDF", app: "resume" },
    };
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach") || q.includes("linkedin")) {
    return {
      text: `You can reach Hamza directly at ${profile.email} or connect via LinkedIn (${profile.linkedin}). You can also click the Hire Me button to get in touch!`,
      action: { label: "Open Hire Me Window", app: "hire" },
    };
  }

  if (q.includes("switch") || q.includes("mode") || q.includes("mac") || q.includes("windows") || q.includes("os")) {
    return {
      text: "You can switch between macOS and Windows 11 anytime! Click the Apple / Windows switch button in the top menu bar (macOS) or bottom right taskbar / Start menu (Windows).",
      action: { label: "Open Settings", app: "settings" },
    };
  }

  if (q.includes("terminal") || q.includes("cli") || q.includes("cmd") || q.includes("command")) {
    return {
      text: "The portfolio features a fully functional CLI terminal! You can type commands like 'about', 'skills', 'projects', 'contact', and 'resume'.",
      action: { label: "Open Terminal", app: "cli" },
    };
  }

  if (q.includes("music") || q.includes("spotify") || q.includes("song")) {
    return {
      text: "Want to listen to tunes while exploring? Open the embedded Spotify app from the dock or taskbar!",
      action: { label: "Open Spotify", app: "spotify" },
    };
  }

  return {
    text: `Thanks for asking! I'm ${profile.name}'s AI assistant. I can help you explore his skills, featured projects, experience, resume, or contact info. What would you like to know?`,
    suggested: ["What are your skills?", "Show me your projects", "Open Resume"],
  };
};
