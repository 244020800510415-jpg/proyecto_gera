export const STORAGE_KEY = 'cecycine-settings';

export const defaultSettings = {
  notificaciones: true,
  modoOscuro: false,
  recordarOrden: true,
  ordenDefault: 'Mes asignado: Julio a Diciembre',
};

export function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : { ...defaultSettings };
  } catch {
    return { ...defaultSettings };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function applyTheme(modoOscuro) {
  document.documentElement.setAttribute('data-theme', modoOscuro ? 'dark' : 'light');
}

export function initTheme() {
  applyTheme(loadSettings().modoOscuro);
}
