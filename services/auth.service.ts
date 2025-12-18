
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  onAuthStateChanged
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  query, 
  collection, 
  where, 
  getDocs,
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { User } from '../types';

export const AuthService = {
  // Converte username em email para o Firebase Auth
  getEmailByUsername: async (username: string): Promise<string | null> => {
    const q = query(collection(db, 'usuarios'), where('username', '==', username.toLowerCase()));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) return null;
    return querySnapshot.docs[0].data().email;
  },

  login: async (username: string, password: string) => {
    const email = await AuthService.getEmailByUsername(username);
    if (!email) throw new Error("Usuário não encontrado.");
    
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, 'usuarios', userCredential.user.uid));
    
    if (userDoc.exists()) {
      // Atualiza último acesso
      await setDoc(doc(db, 'usuarios', userCredential.user.uid), {
        ultimoAcesso: serverTimestamp()
      }, { merge: true });
      return userDoc.data() as User;
    }
    throw new Error("Perfil de usuário não configurado.");
  },

  register: async (userData: Partial<User>, password: string) => {
    // 1. Verifica se username já existe
    const existing = await AuthService.getEmailByUsername(userData.username!);
    if (existing) throw new Error("Este nome de usuário já está em uso.");

    // 2. Cria no Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, userData.email!, password);
    
    // 3. Cria Perfil no Firestore
    const newProfile: User = {
      id: userCredential.user.uid,
      username: userData.username!.toLowerCase(),
      email: userData.email!,
      name: userData.name!,
      role: 'OPERATOR',
      base: userData.base || 'GRU',
      jornada: 8,
      ativo: true,
      criadoEm: serverTimestamp(),
      atualizadoEm: serverTimestamp(),
      ultimoAcesso: serverTimestamp()
    };

    await setDoc(doc(db, 'usuarios', userCredential.user.uid), newProfile);
    return newProfile;
  },

  forgotPassword: async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  },

  logout: async () => {
    await signOut(auth);
  },

  subscribeToAuthChanges: (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const userDoc = await getDoc(doc(db, 'usuarios', fbUser.uid));
        callback(userDoc.exists() ? (userDoc.data() as User) : null);
      } else {
        callback(null);
      }
    });
  }
};
