// Function to apply the correct theme to the <html> element
export function applyTheme(theme) {
  const htmlElement = document.documentElement;

  if (theme === "system") {
    // Check system preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    htmlElement.setAttribute("data-color-scheme", prefersDark ? "dark" : "light");
  } else {
    // User-selected theme
    htmlElement.setAttribute("data-color-scheme", theme);
  }
}

// Function to initialize theme logic on page load
export function initializeTheme() {
  // Load user settings from localStorage
  const savedSettings = JSON.parse(localStorage.getItem("siteSettings")) || {};
  const selectedTheme = savedSettings.theme || "system"; // Default to "system"

  // Apply the saved or default theme
  applyTheme(selectedTheme);

  // Add listener for system theme changes if the system theme is selected
  if (selectedTheme === "system") {
    window.matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", () => {
        applyTheme("system");
      });
  }
}

// Initialize theme when the script loads
initializeTheme();