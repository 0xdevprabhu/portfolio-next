/**
 * Generates theme-aware, hardware-rendered Native SVG cursors (0ms latency, 0% CPU).
 * Called ONLY when the theme color or dark/light mode changes — never on mousemove.
 */

function toCursorUrl(svg: string, hotX: number, hotY: number, fallback: string): string {
  const encoded = encodeURIComponent(svg)
    .replace(/'/g, "%27")
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29");
  return `url("data:image/svg+xml,${encoded}") ${hotX} ${hotY}, ${fallback}`;
}

export function applyDynamicThemeCursors(
  primary: string,
  accent: string,
  isDark: boolean
) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  const arrowStroke = isDark ? "#0f172a" : "#ffffff";
  const badgeBg = isDark ? "#0f172a" : "#0f172a";
  const badgeBorder = accent;

  // 1. Default stealth arrow tinted with active theme primary + accent tip dot
  const defaultSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28' fill='none'><path d='M4 3L21 12.2L12.8 14.3L9.8 22.5L4 3Z' fill='${primary}' stroke='${arrowStroke}' stroke-width='1.8' stroke-linejoin='round'/><circle cx='4.5' cy='3.5' r='2.3' fill='${accent}' stroke='#0f172a' stroke-width='0.8'/></svg>`;

  // 2. Generic interactive button/link: Crisp </> dev badge pointer
  const pointerSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='32' viewBox='0 0 36 32' fill='none'><circle cx='6' cy='6' r='3.6' fill='${accent}' stroke='#0f172a' stroke-width='1.4'/><circle cx='6' cy='6' r='1.3' fill='#ffffff'/><rect x='10' y='11' width='24' height='16' rx='6' fill='${badgeBg}' stroke='${badgeBorder}' stroke-width='1.4'/><text x='22' y='22' text-anchor='middle' fill='${accent}' font-size='8.5' font-weight='800' font-family='monospace'>&lt;/&gt;</text></svg>`;

  // 3. Text input I-beam
  const textSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'><path d='M9 4H15M9 20H15M12 4V20' stroke='${arrowStroke}' stroke-width='3.6' stroke-linecap='round'/><path d='M9 4H15M9 20H15M12 4V20' stroke='${primary}' stroke-width='2' stroke-linecap='round'/></svg>`;

  // 4. External link: ↗ OPEN pill
  const externalSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='32' viewBox='0 0 40 32' fill='none'><circle cx='6' cy='6' r='3.5' fill='${primary}' stroke='#ffffff' stroke-width='1.2'/><rect x='9' y='11' width='29' height='16' rx='8' fill='${primary}' stroke='#ffffff' stroke-width='1.2'/><text x='23.5' y='22' text-anchor='middle' fill='#ffffff' font-size='8' font-weight='800' font-family='sans-serif'>OPEN</text></svg>`;

  // 5. Download CV / PDF: ↓ arrow pill
  const downloadSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='34' viewBox='0 0 36 34' fill='none'><circle cx='6' cy='6' r='3.5' fill='${accent}' stroke='#0f172a' stroke-width='1.2'/><rect x='9' y='11' width='24' height='19' rx='6' fill='${badgeBg}' stroke='${primary}' stroke-width='1.5'/><path d='M21 15V23M21 23L17.5 19.5M21 23L24.5 19.5M16 26H26' stroke='${accent}' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/></svg>`;

  // 6. AI Chatbot / Ask AI: Glowing sparkle AI pill
  const aiSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='34' viewBox='0 0 40 34' fill='none'><path d='M7 1L8.5 5.5L13 7L8.5 8.5L7 13L5.5 8.5L1 7L5.5 5.5L7 1Z' fill='#fde047' stroke='#0f172a' stroke-width='0.9'/><rect x='11' y='12' width='26' height='17' rx='8.5' fill='${badgeBg}' stroke='${accent}' stroke-width='1.4'/><text x='24' y='23.5' text-anchor='middle' fill='#fde047' font-size='9' font-weight='900' font-family='sans-serif'>AI</text></svg>`;

  // 7. Terminal / About CLI: >_ prompt pill
  const terminalSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='32' viewBox='0 0 36 32' fill='none'><circle cx='6' cy='6' r='3.4' fill='#34d399' stroke='#0f172a' stroke-width='1.2'/><rect x='9' y='11' width='24' height='16' rx='5' fill='#020617' stroke='#34d399' stroke-width='1.4'/><text x='21' y='22' text-anchor='middle' fill='#34d399' font-size='9.5' font-weight='800' font-family='monospace'>&gt;_</text></svg>`;

  // 8. Projects Case Study: Eye / VIEW pill
  const viewSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='42' height='32' viewBox='0 0 42 32' fill='none'><circle cx='6' cy='6' r='3.5' fill='${accent}' stroke='#0f172a' stroke-width='1.2'/><rect x='9' y='11' width='31' height='16' rx='8' fill='${badgeBg}' stroke='${accent}' stroke-width='1.4'/><text x='24.5' y='22' text-anchor='middle' fill='#ffffff' font-size='8' font-weight='800' font-family='sans-serif'>VIEW</text></svg>`;

  // 9. Portrait / Photo Zoom: Camera lens reticle
  const zoomSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='34' viewBox='0 0 36 34' fill='none'><circle cx='14' cy='14' r='9.5' fill='${badgeBg}' fill-opacity='0.82' stroke='${accent}' stroke-width='2'/><path d='M14 9.5V18.5M9.5 14H18.5' stroke='#ffffff' stroke-width='1.8' stroke-linecap='round'/><path d='M21 21L29 29' stroke='${primary}' stroke-width='3' stroke-linecap='round'/></svg>`;

  // 10. Certificates: Verified Shield badge
  const certSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='34' viewBox='0 0 36 34' fill='none'><circle cx='6' cy='6' r='3.3' fill='#10b981' stroke='#0f172a' stroke-width='1.2'/><path d='M21 9L30 12.5V19C30 24.2 26 27.8 21 29.5C16 27.8 12 24.2 12 19V12.5L21 9Z' fill='${badgeBg}' stroke='#10b981' stroke-width='1.6'/><path d='M17.2 19.2L19.8 21.8L25 16.4' stroke='#10b981' stroke-width='2.1' stroke-linecap='round' stroke-linejoin='round'/></svg>`;

  // 11. Contact Send: Paper Plane badge
  const sendSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='34' viewBox='0 0 36 34' fill='none'><circle cx='6' cy='6' r='3.3' fill='${accent}' stroke='#0f172a' stroke-width='1.2'/><rect x='9' y='10' width='24' height='20' rx='6' fill='${primary}' stroke='#ffffff' stroke-width='1.3'/><path d='M14 20.5L27 14.5L22.5 25.5L19.5 21.5L14 20.5Z' fill='#ffffff'/></svg>`;

  // 12. Experience Git Branch: Commit node badge
  const gitSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='32' viewBox='0 0 36 32' fill='none'><circle cx='6' cy='6' r='3.5' fill='${primary}' stroke='#ffffff' stroke-width='1.3'/><rect x='10' y='11' width='24' height='16' rx='6' fill='${badgeBg}' stroke='${primary}' stroke-width='1.4'/><circle cx='17' cy='19' r='2.3' fill='${accent}'/><circle cx='27' cy='19' r='2.3' fill='#34d399'/><path d='M19.3 19H24.7' stroke='#94a3b8' stroke-width='1.4'/></svg>`;

  // 13. Skills Matrix: Lightning inspect badge
  const skillSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='34' height='32' viewBox='0 0 34 32' fill='none'><circle cx='6' cy='6' r='3.4' fill='${accent}' stroke='#0f172a' stroke-width='1.2'/><rect x='10' y='10' width='20' height='19' rx='6' fill='${badgeBg}' stroke='${accent}' stroke-width='1.4'/><path d='M21.2 13L15.5 20H19.6L18.4 26L24.5 18.6H20.3L21.2 13Z' fill='#fde047'/></svg>`;

  root.style.setProperty("--cur-default", toCursorUrl(defaultSvg, 4, 3, "auto"));
  root.style.setProperty("--cur-pointer", toCursorUrl(pointerSvg, 6, 6, "pointer"));
  root.style.setProperty("--cur-text", toCursorUrl(textSvg, 12, 12, "text"));
  root.style.setProperty("--cur-external", toCursorUrl(externalSvg, 6, 6, "pointer"));
  root.style.setProperty("--cur-download", toCursorUrl(downloadSvg, 6, 6, "pointer"));
  root.style.setProperty("--cur-ai", toCursorUrl(aiSvg, 7, 7, "pointer"));
  root.style.setProperty("--cur-terminal", toCursorUrl(terminalSvg, 6, 6, "pointer"));
  root.style.setProperty("--cur-view", toCursorUrl(viewSvg, 6, 6, "pointer"));
  root.style.setProperty("--cur-zoom", toCursorUrl(zoomSvg, 14, 14, "zoom-in"));
  root.style.setProperty("--cur-cert", toCursorUrl(certSvg, 6, 6, "pointer"));
  root.style.setProperty("--cur-send", toCursorUrl(sendSvg, 6, 6, "pointer"));
  root.style.setProperty("--cur-git", toCursorUrl(gitSvg, 6, 6, "pointer"));
  root.style.setProperty("--cur-skill", toCursorUrl(skillSvg, 6, 6, "pointer"));
}
