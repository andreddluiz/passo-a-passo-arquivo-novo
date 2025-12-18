
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  onSnapshot, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';

/**
 * Serviço genérico para operações de banco de dados.
 */
export const DatabaseService = {
  // Salva ou atualiza um documento
  save: async (collectionName: string, id: string, data: any) => {
    const docRef = doc(db, collectionName, id);
    return await setDoc(docRef, {
      ...data,
      atualizadoEm: serverTimestamp()
    }, { merge: true });
  },

  // Busca documento por ID
  getById: async (collectionName: string, id: string) => {
    const docRef = doc(db, collectionName, id);
    const snap = await getDoc(docRef);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  // Busca coleção com filtro
  getByFilter: async (collectionName: string, field: string, value: any) => {
    const q = query(collection(db, collectionName), where(field, '==', value));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }
};
