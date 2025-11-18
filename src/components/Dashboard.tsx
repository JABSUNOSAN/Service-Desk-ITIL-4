import { TrendingUp, TrendingDown, Clock, CheckCircle2, AlertCircle, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Ticket } from '../App';
import { usePermissions } from '../hooks/usePermissions';
import { useAuth } from '../contexts/AuthContext';

interface DashboardProps {
  onViewChange: (view: 'dashboard' | 'tickets' | 'analytics' | 'new-ticket') => void;
  tickets: Ticket[];
}

export function Dashboard({ onViewChange, tickets }: DashboardProps) {
  const { user } = useAuth();
  const { isEndUser } = usePermissions();

  // Filtrar tickets según el rol del usuario
  const visibleTickets = isEndUser
    ? tickets.filter(ticket => ticket.correoSolicitante === user?.email)
    : tickets;

  const totalTickets = visibleTickets.length;
  const ticketsAbiertos = visibleTickets.filter(t => t.estado === 'abierto').length;
  const ticketsEnProgreso = visibleTickets.filter(t => t.estado === 'en_progreso').length;
  const ticketsResueltos = visibleTickets.filter(t => t.estado === 'resuelto').length;

  const ticketsConSLA = visibleTickets.filter(t => {
    if (!t.fechaRespuesta) return false;
    const tiempoRespuesta = (t.fechaRespuesta.getTime() - t.fechaCreacion.getTime()) / 60000;
    return tiempoRespuesta <= t.slaRespuesta;
  });

  const porcentajeSLA = visibleTickets.filter(t => t.fechaRespuesta).length > 0
    ? Math.round((ticketsConSLA.length / visibleTickets.filter(t => t.fechaRespuesta).length) * 100)
    : 0;

  const satisfaccionPromedio = visibleTickets
    .filter(t => t.satisfaccion)
    .reduce((acc, t) => acc + (t.satisfaccion || 0), 0) / visibleTickets.filter(t => t.satisfaccion).length || 0;

  const ticketsRecientes = visibleTickets
    .sort((a, b) => b.fechaCreacion.getTime() - a.fechaCreacion.getTime())
    .slice(0, 5);

  const categoriaStats = visibleTickets.reduce((acc, ticket) => {
    const categoria = ticket.categoria.split('_')[0];
    acc[categoria] = (acc[categoria] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Mensaje para usuarios finales */}
      {isEndUser && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <p className="text-sm text-blue-800">
              <strong>Vista de Usuario:</strong> Estás viendo únicamente tus tickets. Los técnicos y administradores pueden ver todos los tickets del sistema.
            </p>
          </CardContent>
        </Card>
      )}

      {/* KPIs Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Tickets</CardTitle>
            <AlertCircle className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalTickets}</div>
            <p className="text-xs text-gray-500 mt-1">
              {ticketsAbiertos} abiertos, {ticketsEnProgreso} en progreso
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Cumplimiento SLA</CardTitle>
            <Clock className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{porcentajeSLA}%</div>
            <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
              <TrendingUp className="h-3 w-3" />
              +5% vs mes anterior
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Tickets Resueltos</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{ticketsResueltos}</div>
            <p className="text-xs text-gray-500 mt-1">
              Hoy: 3 tickets cerrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Satisfacción</CardTitle>
            <Users className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{satisfaccionPromedio.toFixed(1)}/5</div>
            <div className="flex items-center gap-1 text-xs text-red-600 mt-1">
              <TrendingDown className="h-3 w-3" />
              -0.2 vs mes anterior
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tickets por Categoría */}
      <Card>
        <CardHeader>
          <CardTitle>Incidentes por Categoría</CardTitle>
          <CardDescription>Distribución de tickets según tipo de incidente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(categoriaStats).map(([categoria, count]) => (
              <div key={categoria} className="flex flex-col gap-1">
                <span className="text-xs text-gray-500 capitalize">{categoria}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl">{count}</span>
                  <span className="text-xs text-gray-400">tickets</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tickets Recientes */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Tickets Recientes</CardTitle>
            <CardDescription>Últimos incidentes reportados</CardDescription>
          </div>
          <Button onClick={() => onViewChange('tickets')} variant="outline" size="sm">
            Ver todos
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {ticketsRecientes.length > 0 ? (
              ticketsRecientes.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-start justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => onViewChange('tickets')}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-gray-500">{ticket.id}</span>
                      <Badge
                        variant={
                          ticket.prioridad === 'critica' || ticket.prioridad === 'alta'
                            ? 'destructive'
                            : 'secondary'
                        }
                      >
                        {ticket.prioridad}
                      </Badge>
                    </div>
                    <h4 className="text-sm text-gray-900 truncate">{ticket.titulo}</h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {ticket.solicitante} • {ticket.fechaCreacion.toLocaleDateString('es-ES')}
                    </p>
                  </div>
                  <Badge
                    variant={
                      ticket.estado === 'resuelto'
                        ? 'default'
                        : ticket.estado === 'en_progreso'
                          ? 'secondary'
                          : 'outline'
                    }
                    className="ml-2"
                  >
                    {ticket.estado.replace('_', ' ')}
                  </Badge>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p className="text-sm">No tienes tickets aún</p>
                <Button
                  onClick={() => onViewChange('new-ticket')}
                  variant="link"
                  size="sm"
                  className="mt-2"
                >
                  Crear tu primer ticket
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* SLA Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>SLA - Tiempo de Respuesta</CardTitle>
            <CardDescription>Tiempos promedio por categoría</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Conectividad</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm">12 min</span>
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Usuario/Contraseñas</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm">25 min</span>
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: '83%' }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Aplicaciones</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm">48 min</span>
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Hardware</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm">95 min</span>
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500" style={{ width: '79%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Métricas ITIL 4</CardTitle>
            <CardDescription>Indicadores de mejora continua</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Tickets reabiertos</span>
                <span className="text-sm">2.3%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Tiempo medio resolución</span>
                <span className="text-sm">6.8 hrs</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Primera llamada resueltos</span>
                <span className="text-sm">68%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Tickets escalados</span>
                <span className="text-sm">12%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
