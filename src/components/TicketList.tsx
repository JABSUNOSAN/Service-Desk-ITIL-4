import { useState } from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { estadoLabels, prioridadLabels, categorias, tipoLabels } from '../lib/mockData';
import { Ticket, TicketStatus, TicketPriority } from '../App';
import { usePermissions } from '../hooks/usePermissions';
import { useAuth } from '../contexts/AuthContext';

interface TicketListProps {
  onTicketSelect: (ticket: Ticket) => void;
  tickets: Ticket[];
}

export function TicketList({ onTicketSelect, tickets }: TicketListProps) {
  const { user } = useAuth();
  const { canManageTickets, isEndUser } = usePermissions();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState<TicketStatus | 'todos'>('todos');
  const [filterPrioridad, setFilterPrioridad] = useState<TicketPriority | 'todos'>('todos');
  const [sortBy, setSortBy] = useState<'fecha' | 'prioridad'>('fecha');

  // Filtrar tickets según rol del usuario
  const visibleTickets = isEndUser
    ? tickets.filter(ticket => ticket.correoSolicitante === user?.email)
    : tickets;

  let filteredTickets = visibleTickets.filter(ticket => {
    const matchesSearch = ticket.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.solicitante.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado = filterEstado === 'todos' || ticket.estado === filterEstado;
    const matchesPrioridad = filterPrioridad === 'todos' || ticket.prioridad === filterPrioridad;

    return matchesSearch && matchesEstado && matchesPrioridad;
  });

  filteredTickets = filteredTickets.sort((a, b) => {
    if (sortBy === 'fecha') {
      return b.fechaCreacion.getTime() - a.fechaCreacion.getTime();
    } else {
      const prioridadOrder = { critica: 0, alta: 1, media: 2, baja: 3 };
      return prioridadOrder[a.prioridad] - prioridadOrder[b.prioridad];
    }
  });

  const getPrioridadColor = (prioridad: TicketPriority) => {
    switch (prioridad) {
      case 'critica': return 'bg-red-100 text-red-800 border-red-200';
      case 'alta': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'media': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'baja': return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getEstadoColor = (estado: TicketStatus) => {
    switch (estado) {
      case 'abierto': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'en_progreso': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'resuelto': return 'bg-green-100 text-green-800 border-green-200';
      case 'cerrado': return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'incidente': return 'bg-red-50 text-red-700 border-red-200';
      case 'solicitud': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'problema': return 'bg-orange-50 text-orange-700 border-orange-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const calcularSLAStatus = (ticket: Ticket) => {
    if (!ticket.fechaRespuesta && ticket.estado === 'abierto') {
      const minutosDesdeCreacion = (Date.now() - ticket.fechaCreacion.getTime()) / 60000;
      if (minutosDesdeCreacion > ticket.slaRespuesta) {
        return 'vencido';
      } else if (minutosDesdeCreacion > ticket.slaRespuesta * 0.8) {
        return 'proximo';
      }
    }
    return 'cumplido';
  };

  return (
    <div className="space-y-6">
      {/* Mensaje informativo para usuarios finales */}
      {isEndUser && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <p className="text-sm text-blue-800">
              <strong>Vista de Usuario:</strong> Estás viendo únicamente tus tickets. Para ver el estado o agregar comentarios, haz clic en cualquier ticket.
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Gestión de Tickets</CardTitle>
            {canManageTickets && (
              <Badge variant="outline" className="text-xs">
                Vista de {user?.rol === 'ADMINISTRADOR' ? 'Administrador' : 'Técnico'}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Búsqueda y Filtros */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar por ID, título o solicitante..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={filterEstado} onValueChange={(v) => setFilterEstado(v as any)}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <SelectValue placeholder="Estado" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los estados</SelectItem>
                <SelectItem value="abierto">Abierto</SelectItem>
                <SelectItem value="en_progreso">En Progreso</SelectItem>
                <SelectItem value="resuelto">Resuelto</SelectItem>
                <SelectItem value="cerrado">Cerrado</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterPrioridad} onValueChange={(v) => setFilterPrioridad(v as any)}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4" />
                  <SelectValue placeholder="Prioridad" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todas</SelectItem>
                <SelectItem value="critica">Crítica</SelectItem>
                <SelectItem value="alta">Alta</SelectItem>
                <SelectItem value="media">Media</SelectItem>
                <SelectItem value="baja">Baja</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Resultados */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Mostrando {filteredTickets.length} de {visibleTickets.length} tickets
              {isEndUser && ' (tus tickets)'}
            </p>
            <div className="flex gap-2">
              <Button
                variant={sortBy === 'fecha' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortBy('fecha')}
              >
                Más recientes
              </Button>
              <Button
                variant={sortBy === 'prioridad' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortBy('prioridad')}
              >
                Por prioridad
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Tickets */}
      <div className="space-y-3">
        {filteredTickets.map((ticket) => {
          const slaStatus = calcularSLAStatus(ticket);
          const isOwnTicket = ticket.correoSolicitante === user?.email;

          return (
            <Card
              key={ticket.id}
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onTicketSelect(ticket)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* ID y SLA Status */}
                  <div className="flex flex-col items-center gap-2 min-w-[80px]">
                    <span className="text-sm text-gray-900">{ticket.id}</span>
                    {slaStatus === 'vencido' && (
                      <Badge variant="destructive" className="text-xs">SLA Vencido</Badge>
                    )}
                    {slaStatus === 'proximo' && (
                      <Badge variant="outline" className="text-xs border-orange-300 text-orange-700">
                        SLA Próximo
                      </Badge>
                    )}
                    {isEndUser && isOwnTicket && (
                      <Badge variant="outline" className="text-xs border-blue-300 text-blue-700">
                        Tu ticket
                      </Badge>
                    )}
                  </div>

                  {/* Contenido Principal */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-gray-900 mb-2">{ticket.titulo}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{ticket.descripcion}</p>

                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge className={getTipoColor(ticket.tipo)}>
                        {tipoLabels[ticket.tipo]}
                      </Badge>
                      <Badge className={getPrioridadColor(ticket.prioridad)}>
                        {prioridadLabels[ticket.prioridad]}
                      </Badge>
                      <Badge className={getEstadoColor(ticket.estado)}>
                        {estadoLabels[ticket.estado]}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {categorias[ticket.categoria]}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                      <span>Solicitante: {ticket.solicitante}</span>
                      {ticket.asignado && <span>Asignado: {ticket.asignado}</span>}
                      {!ticket.asignado && canManageTickets && (
                        <span className="text-orange-600 font-medium">Sin asignar</span>
                      )}
                      <span>Creado: {ticket.fechaCreacion.toLocaleString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</span>
                    </div>
                  </div>

                  {/* Indicador de Satisfacción */}
                  {ticket.satisfaccion && (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xs text-gray-500">Satisfacción</span>
                      <div className="text-lg text-yellow-600">
                        {ticket.satisfaccion}/5 ⭐
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}

        {filteredTickets.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-gray-500 mb-2">
                No se encontraron tickets con los filtros seleccionados.
              </p>
              {isEndUser && visibleTickets.length === 0 && (
                <p className="text-sm text-gray-400">
                  Aún no has creado ningún ticket.
                </p>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
