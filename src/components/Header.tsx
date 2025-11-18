import { Menu, LayoutDashboard, Ticket, BarChart3, Plus, LogOut, User, Settings, Shield } from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from './ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useAuth } from '../contexts/AuthContext';
import { usePermissions } from '../hooks/usePermissions';

type View = 'dashboard' | 'tickets' | 'analytics' | 'new-ticket' | 'user-management';

interface HeaderProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function Header({ currentView, onViewChange }: HeaderProps) {
  const { user, logout } = useAuth();
  const { isAdmin } = usePermissions();

  const handleLogout = () => {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
      logout();
    }
  };

  const navigation = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tickets' as View, label: 'Tickets', icon: Ticket },
    { id: 'analytics' as View, label: 'Análisis', icon: BarChart3 },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo y Nombre */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Ticket className="w-6 h-6 text-white" />
            </div>

            <div>
              <h1 className="text-gray-900">TechServices Mesa de Servicios</h1>
              <p className="text-xs text-gray-500">ITIL 4 Service Desk</p>
            </div>
          </div>

          {/* Navegación Desktop */}
          <nav className="hidden md:flex items-center gap-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? 'default' : 'ghost'}
                  onClick={() => onViewChange(item.id)}
                  className="gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              );
            })}

            <Button
              onClick={() => onViewChange('new-ticket')}
              className="gap-2 ml-2"
            >
              <Plus className="w-4 h-4" />
              Nuevo Ticket
            </Button>

            {/* Menú de Usuario - Desktop */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 ml-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium">{user?.nombre}</p>
                    <p className="text-xs text-gray-500">{user?.rol.replace('_', ' ')}</p>
                  </div>
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{user?.nombre}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                {isAdmin && (
                  <DropdownMenuItem onClick={() => onViewChange('user-management')}>
                    <Shield className="mr-2 h-4 w-4" />
                    <span>Gestión de Usuarios</span>
                  </DropdownMenuItem>
                )}

                <DropdownMenuItem onClick={() => alert('Configuración próximamente')}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Configuración</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Cerrar Sesión</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Navegación Mobile */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>

            <SheetContent>
              <div className="flex flex-col gap-4 mt-8">
                {/* Información del Usuario - Mobile */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg mb-2">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{user?.nombre}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                    <p className="text-xs text-blue-600">{user?.rol.replace('_', ' ')}</p>
                  </div>
                </div>

                {/* Navegación - Mobile */}
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={currentView === item.id ? 'default' : 'ghost'}
                      onClick={() => onViewChange(item.id)}
                      className="gap-2 w-full justify-start"
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Button>
                  );
                })}

                <Button
                  onClick={() => onViewChange('new-ticket')}
                  className="gap-2 w-full justify-start"
                >
                  <Plus className="w-4 h-4" />
                  Nuevo Ticket
                </Button>

                {/* Opciones de Usuario - Mobile */}
                {isAdmin && (
                  <>
                    <div className="border-t my-2"></div>
                    <Button
                      variant="ghost"
                      onClick={() => onViewChange('user-management')}
                      className="gap-2 w-full justify-start"
                    >
                      <Shield className="w-4 h-4" />
                      Gestión de Usuarios
                    </Button>
                  </>
                )}

                <Button
                  variant="ghost"
                  onClick={() => alert('Configuración próximamente')}
                  className="gap-2 w-full justify-start"
                >
                  <Settings className="w-4 h-4" />
                  Configuración
                </Button>

                <div className="border-t my-2"></div>

                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="gap-2 w-full justify-start text-red-600 hover:text-red-700"
                >
                  <LogOut className="w-4 h-4" />
                  Cerrar Sesión
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
