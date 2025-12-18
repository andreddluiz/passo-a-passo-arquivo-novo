
export interface Palette {
  name: string;
  primary: string;
  dark: string;
}

export const palettes: Palette[] = [
  { name: 'GOL (Padrão)', primary: '#FF6B35', dark: '#E85A2A' },
  { name: 'AZUL', primary: '#2196F3', dark: '#1976D2' },
  { name: 'VERDE', primary: '#4CAF50', dark: '#388E3C' },
  { name: 'ROXO', primary: '#9C27B0', dark: '#7B1FA2' },
  { name: 'VERMELHO', primary: '#F44336', dark: '#D32F2F' }
];

export const applyTheme = (primary: string, dark: string) => {
  document.documentElement.style.setProperty('--gol-primary', primary);
  document.documentElement.style.setProperty('--gol-dark', dark);
};
