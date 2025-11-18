export type UserRole = "ADMINISTRADOR" | "TECNICO" | "USUARIO_FINAL";

export interface User {
  id: string;
  nombre: string;
  email: string;
  rol: UserRole;
  createdAt: Date;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (roles: UserRole[]) => boolean;
}
