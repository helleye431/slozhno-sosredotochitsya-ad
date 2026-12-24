const themes = ['light', 'dark', 'auto'];

(function initTheme() {
  let savedTheme;

  try {
    savedTheme = localStorage.getItem('theme');
  } catch {
    savedTheme = 'auto';
  }

  setTheme(savedTheme);
})();

document.addEventListener('DOMContentLoaded', () => {
  const currentTheme = themes.find((theme) =>
    document.documentElement.classList.contains(`theme-${theme}`),
  );
  const themeButtons = [
    ...document.querySelectorAll('.header__theme-menu-button'),
  ];
  setActiveButton(themeButtons, currentTheme);

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const chosenTheme = themes.find((theme) =>
        button.classList.contains(`header__theme-menu-button_type_${theme}`),
      );
      setTheme(chosenTheme);
      setActiveButton(themeButtons, chosenTheme);
    });
  });
});

function setTheme(theme) {
  const chosenTheme = themes.includes(theme) ? theme : 'auto';
  document.documentElement.classList.remove(
    ...themes.map((value) => `theme-${value}`),
  );
  document.documentElement.classList.add(`theme-${chosenTheme}`);

  try {
    localStorage.setItem('theme', chosenTheme);
  } catch {
    // При недоступном хранилище тема продолжает работать до перезагрузки.
  }
}

function setActiveButton(buttonsArray, theme) {
  const chosenTheme = themes.includes(theme) ? theme : 'auto';

  buttonsArray.forEach((button) => {
    const isActive = button.classList.contains(
      `header__theme-menu-button_type_${chosenTheme}`,
    );
    button.classList.toggle('header__theme-menu-button_active', isActive);
    button.disabled = isActive;
  });
}
