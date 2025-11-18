import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';  // <-- NUEVO
import { UserRole } from '../types/auth.types';     // <-- NUEVO
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Server, Shield, Zap, CheckCircle2, Lock, User } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// <-- QUITAMOS LA PROP onLogin, ya no la necesitamos
export function Login() {
  const { login } = useAuth();  // <-- NUEVO
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {  // <-- async agregado
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Por favor ingrese usuario y contraseña');
      return;
    }

    // Validación simple para demo
    if (password.length < 4) {
      setError('Contraseña incorrecta');
      return;
    }

    // <-- NUEVA LÓGICA: Determinar rol según el usuario
    let rol: UserRole = 'USUARIO_FINAL'; // Por defecto

    if (username.toLowerCase() === 'admin' || username.toLowerCase() === 'administrador') {
      rol = 'ADMINISTRADOR';
    } else if (username.toLowerCase() === 'tecnico' || username.toLowerCase() === 'soporte' || username.toLowerCase() === 'tech') {
      rol = 'TECNICO';
    }

    // <-- Llamar al login del contexto
    await login(username + '@techservices.com', password, rol);
  };

  const features = [
    {
      icon: Server,
      title: 'Gestión Centralizada',
      description: 'Control total de incidentes y solicitudes'
    },
    {
      icon: Zap,
      title: 'Respuesta Rápida',
      description: 'Tiempos de respuesta optimizados según SLA'
    },
    {
      icon: Shield,
      title: 'Seguridad ITIL 4',
      description: 'Cumplimiento de mejores prácticas'
    },
    {
      icon: CheckCircle2,
      title: 'Alta Satisfacción',
      description: 'Seguimiento de calidad del servicio'
    }
  ];

  return (
    <div className="min-h-screen flex">
      {/* Panel Izquierdo - Información */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 relative overflow-hidden">
        {/* Imagen de fondo con overlay */}
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwc2VydmVyJTIwcm9vbXxlbnwxfHx8fDE3NjMzOTQ5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Technology Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Patrón decorativo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          {/* Logo y Título */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-xl">
                <Server className="w-8 h-8 text-blue-600" />
              </div>

              <div>
                <h1 className="text-white text-2xl">TechServices S.A.S</h1>
                <p className="text-blue-200 text-sm">Mesa de Servicios ITIL 4</p>
              </div>
            </div>

            <div className="max-w-md">
              <h2 className="text-4xl mb-4">
                Sistema Integrado de Gestión de Servicios TI
              </h2>
              <p className="text-blue-100 text-lg">
                Plataforma profesional para la administración de incidentes, solicitudes y problemas bajo el marco ITIL 4
              </p>
            </div>
          </div>

          {/* Características */}
          <div className="grid grid-cols-2 gap-4 max-w-2xl">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <div>
                    <h3 className="text-white text-sm mb-1">{feature.title}</h3>
                    <p className="text-blue-200 text-xs">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="text-blue-200 text-sm">
            <p>© 2025 TechServices S.A.S. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>

      {/* Panel Derecho - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Logo Mobile */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <Server className="w-7 h-7 text-white" />
            </div>

            <div>
              <h1 className="text-gray-900">TechServices</h1>
              <p className="text-sm text-gray-500">Mesa de Servicios</p>
            </div>
          </div>

          <Card className="border-gray-200 shadow-lg">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
              <CardDescription>
                Ingrese sus credenciales para acceder al sistema
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Usuario</Label>

                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

                    <Input
                      id="username"
                      type="text"
                      placeholder="nombre.usuario"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10"
                      autoComplete="username"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña</Label>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      autoComplete="current-password"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                <Button type="submit" className="w-full">
                  Acceder al Sistema
                </Button>

                <div className="text-center pt-4">
                  <button
                    type="button"
                    className="text-sm text-blue-600 hover:text-blue-700"
                    onClick={() => alert('Contacte al administrador del sistema')}
                  >
                    ¿Olvidó su contraseña?
                  </button>
                </div>
              </form>

              {/* Demo Info - ACTUALIZADO */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-800 mb-2">
                  <strong>Modo Demo:</strong> Usuarios de prueba con diferentes roles
                </p>

                <div className="text-xs text-blue-700 space-y-1">
                  <p>• <strong>Administrador:</strong> admin / 1234</p>
                  <p>• <strong>Técnico:</strong> soporte / 1234</p>
                  <p>• <strong>Usuario Final:</strong> juan / 1234</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tecnologías */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500 mb-3">Basado en las mejores prácticas</p>

            <div className="flex items-center justify-center gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-2 mx-auto border border-gray-200">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>

                <p className="text-xs text-gray-600">ITIL 4</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-2 mx-auto border border-gray-200">
                  <Server className="w-6 h-6 text-blue-600" />
                </div>

                <p className="text-xs text-gray-600">Service Desk</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-2 mx-auto border border-gray-200">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>

                <p className="text-xs text-gray-600">SLA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
