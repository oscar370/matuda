export const THEME_SCRIPT = `(() => {
  try {
    const stored = localStorage.getItem("heroui-theme") ?? "system";
    const theme =
      stored === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : stored;
    document.documentElement.classList.add(theme);
    document.documentElement.setAttribute("data-theme", theme);
  } catch {}
})();`;
