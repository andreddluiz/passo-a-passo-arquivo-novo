
import { create } from 'zustand';
import { SystemSettings } from '../types';
import { applyTheme, palettes } from '../theme/themes';

interface SettingsActions {
  setSettings: (settings: Partial<SystemSettings>) => void;
  loadSettings: (settings: SystemSettings) => void;
}

const defaultSettings: SystemSettings = {
  systemName: 'ShiftFlow System',
  logoUrl: '',
  primaryColor: palettes[0].primary,
  darkColor: palettes[0].dark,
  paletteName: palettes[0].name,
  updatedAt: new Date(),
  updatedBy: 'system'
};

export const useSettingsStore = create<SystemSettings & SettingsActions>((set) => ({
  ...defaultSettings,

  setSettings: (newSettings) => {
    set((state) => {
      const updated = { ...state, ...newSettings };
      if (updated.primaryColor && updated.darkColor) {
        applyTheme(updated.primaryColor, updated.darkColor);
      }
      return updated;
    });
  },

  loadSettings: (settings) => {
    set(settings);
    applyTheme(settings.primaryColor, settings.darkColor);
  },
}));
