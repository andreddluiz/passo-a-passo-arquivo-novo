
import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp,
  getDocs,
  where
} from 'firebase/firestore';
import { db } from './firebase';
import { Base } from '../types';

const BASES_COLLECTION = 'bases';

export const BaseService = {
  // Escuta todas as bases em tempo real
  subscribeToBases: (callback: (bases: Base[]) => void) => {
    const q = query(collection(db, BASES_COLLECTION), orderBy('nome', 'asc'));
    return onSnapshot(q, (snapshot) => {
      const bases = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Base[];
      callback(bases);
    });
  },

  // Cria nova base
  createBase: async (baseData: Omit<Base, 'id' | 'criadoEm' | 'atualizadoEm'>) => {
    // Validação de unicidade de nome (opcional: pode ser feito via regras do firestore ou verificação prévia)
    const q = query(collection(db, BASES_COLLECTION), where('nome', '==', baseData.nome.toUpperCase()));
    const existing = await getDocs(q);
    if (!existing.empty) throw new Error("Uma base com este nome já existe.");

    return await addDoc(collection(db, BASES_COLLECTION), {
      ...baseData,
      nome: baseData.nome.toUpperCase(),
      criadoEm: serverTimestamp(),
      atualizadoEm: serverTimestamp()
    });
  },

  // Atualiza base existente
  updateBase: async (id: string, baseData: Partial<Base>) => {
    const docRef = doc(db, BASES_COLLECTION, id);
    return await updateDoc(docRef, {
      ...baseData,
      nome: baseData.nome?.toUpperCase(),
      atualizadoEm: serverTimestamp()
    });
  },

  // Remove base
  deleteBase: async (id: string) => {
    const docRef = doc(db, BASES_COLLECTION, id);
    return await deleteDoc(docRef);
  }
};
