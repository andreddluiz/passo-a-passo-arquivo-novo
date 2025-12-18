
export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'OPERATOR' | 'SUPERVISOR';
  base: string;
  jornada: number;
  ativo: boolean;
  criadoEm: any;
  atualizadoEm: any;
  ultimoAcesso: any;
}

export interface Base {
  id: string;
  nome: string;
  descricao: string;
  jornada: 6 | 8;
  numeroTurnos: number;
  ativa: boolean;
  criadoEm: any;
  atualizadoEm: any;
}

export interface ShiftEntry {
  id: string;
  timestamp: Date;
  authorId: string;
  authorName: string;
  category: 'OPERATIONAL' | 'SAFETY' | 'MAINTENANCE' | 'OTHER';
  content: string;
  status: 'PENDING' | 'RESOLVED' | 'CRITICAL';
}

export interface SystemSettings {
  systemName: string;
  logoUrl: string;
  primaryColor: string;
  darkColor: string;
  paletteName: string;
  updatedAt: any;
  updatedBy: string;
}

export interface ShiftFlowState {
  user: User | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  loading: boolean;
  error: string | null;
}
