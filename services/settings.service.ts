
import { doc, getDoc, setDoc, updateDoc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { SystemSettings } from '../types';

const SETTINGS_DOC_ID = 'main_config';

export const SettingsService = {
  // Escuta mudanças em tempo real (importante para atualização em todos os terminais)
  subscribeToSettings: (baseId: string, callback: (settings: SystemSettings) => void) => {
    const docRef = doc(db, 'configuracoes', baseId, 'sistema', SETTINGS_DOC_ID);
    return onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        callback(docSnap.data() as SystemSettings);
      }
    });
  },

  // Salva configurações
  saveSettings: async (baseId: string, settings: Partial<SystemSettings>, userId: string) => {
    const docRef = doc(db, 'configuracoes', baseId, 'sistema', SETTINGS_DOC_ID);
    const dataToSave = {
      ...settings,
      updatedAt: new Date(),
      updatedBy: userId
    };

    try {
      await setDoc(docRef, dataToSave, { merge: true });
      return true;
    } catch (error) {
      console.error("Erro ao salvar configurações:", error);
      throw error;
    }
  }
};
