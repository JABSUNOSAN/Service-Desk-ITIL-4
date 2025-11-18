import { useAuth } from "../contexts/AuthContext";

export const usePermissions = () => {
  const { user, hasRole } = useAuth();

  return {
    // Permisos específicos por acción
    canCreateUsers: hasRole(["ADMINISTRADOR"]),
    canManageTickets: hasRole(["TECNICO", "ADMINISTRADOR"]),
    canCreateTickets: hasRole(["USUARIO_FINAL", "TECNICO", "ADMINISTRADOR"]),

    // Verificadores de rol
    isAdmin: hasRole(["ADMINISTRADOR"]),
    isTechnician: hasRole(["TECNICO"]),
    isEndUser: hasRole(["USUARIO_FINAL"]),
  };
};
