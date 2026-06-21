// Theme Management System
const initTheme = () => {
  const savedTheme = localStorage.getItem('cv-theme') || 'light';
  setTheme(savedTheme);
};

const setTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcons(theme);
};

const updateThemeIcons = (theme) => {
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');
  if (theme === 'dark') {
    if (sunIcon) sunIcon.style.display = 'block';
    if (moonIcon) moonIcon.style.display = 'none';
  } else {
    if (sunIcon) sunIcon.style.display = 'none';
    if (moonIcon) moonIcon.style.display = 'block';
  }
};

const toggleTheme = () => {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  localStorage.setItem('cv-theme', newTheme);
};

// Event Listeners Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Load the initial theme settings
  initTheme();

  // Attach theme button event listener
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // Cross-tab theme synchronization
  // If the user changes the theme on the main portfolio website, this tab updates automatically
  window.addEventListener('storage', (e) => {
    if (e.key === 'cv-theme') {
      const newTheme = e.newValue || 'light';
      setTheme(newTheme);
    }
  });

  // Track download clicks (Optional analytics hook could go here)
  const downloadBtn = document.getElementById('download-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      console.log('CV PDF download triggered.');
    });
  }
});
