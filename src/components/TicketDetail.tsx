import { ArrowLeft, Clock, User, Tag, Calendar, MessageSquare, CheckCircle, FileText, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Ticket, TicketStatus } from '../App';
import { categorias, estadoLabels, prioridadLabels, tipoLabels } from '../lib/mockData';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePermissions } from '../hooks/usePermissions';
import { SatisfactionSurvey } from './SatisfactionSurvey';

interface TicketDetailProps {
  ticket: Ticket;
  onBack: () => void;
  onUpdate: (ticket: Ticket) => void;
  currentUser: string;
}

export function TicketDetail({ ticket, onBack, onUpdate, currentUser }: TicketDetailProps) {
  const { user } = useAuth();
  const { canManageTickets, isEndUser } = usePermissions();

  const [nuevoComentario, setNuevoComentario] = useState('');
  const [estado, setEstado] = useState<TicketStatus>(ticket.estado);
  const [asignado, setAsignado] = useState(ticket.asignado || '');

  // Verificar permisos
  const isOwnTicket = ticket.correoSolicitante === user?.email;
  const canComment = canManageTickets || isOwnTicket;
  const canChangeStatus = canManageTickets;
  const canAssign = canManageTickets;

  // Guardar el estado original para comparar
  const originalEstado = ticket.estado;

  const tiempoRespuesta = ticket.fechaRespuesta
    ? Math.round((ticket.fechaRespuesta.getTime() - ticket.fechaCreacion.getTime()) / 60000)
    : null;

  const tiempoResolucion = ticket.fechaResolucion
    ? Math.round((ticket.fechaResolucion.getTime() - ticket.fechaCreacion.getTime()) / 3600000)
    : null;

  const handleAgregarComentario = () => {
    if (!canComment) {
      alert('No tienes permisos para comentar en este ticket');
      return;
    }

    if (nuevoComentario.trim()) {
      const nuevoComentarioObj = {
        id: `c${Date.now()}`,
        autor: currentUser,
        texto: nuevoComentario,
        fecha: new Date()
      };

      const updatedTicket = {
        ...ticket,
        comentarios: [
          ...ticket.comentarios,
          nuevoComentarioObj
        ]
      };
      onUpdate(updatedTicket);
      setNuevoComentario('');
    }
  };

  const handleGuardarCambios = () => {
    if (!canChangeStatus && (estado !== ticket.estado)) {
      alert('No tienes permisos para cambiar el estado del ticket');
      return;
    }

    if (!canAssign && (asignado !== (ticket.asignado || ''))) {
      alert('No tienes permisos para asignar tickets');
      return;
    }

    const updatedTicket = {
      ...ticket,
      estado,
      asignado: asignado || undefined,
      fechaRespuesta: estado !== 'abierto' && !ticket.fechaRespuesta ? new Date() : ticket.fechaRespuesta,
      fechaResolucion: (estado === 'resuelto' || estado === 'cerrado') && !ticket.fechaResolucion ? new Date() : ticket.fechaResolucion
    };
    onUpdate(updatedTicket);

    // Notificación de cambios
    if (originalEstado !== estado) {
      alert(`Estado cambiado de "${estadoLabels[originalEstado]}" a "${estadoLabels[estado]}"`);
    }
  };

  const getPrioridadColor = (prioridad: string) => {
    switch (prioridad) {
      case 'critica': return 'bg-red-100 text-red-800 border-red-200';
      case 'alta': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'media': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'baja': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleSatisfactionSubmit = (rating: number, comment: string) => {
    const updatedTicket = {
      ...ticket,
      satisfaccion: rating,
      comentarios: comment ? [
        ...ticket.comentarios,
        {
          id: `c${Date.now()}`,
          autor: 'Sistema - Encuesta',
          texto: `Satisfacción: ${rating}/5 - ${comment}`,
          fecha: new Date()
        }
      ] : ticket.comentarios
    };
    onUpdate(updatedTicket);
  };


  return (
    <div className="space-y-6">
      {/* Mensaje de permisos limitados */}
      {isEndUser && !isOwnTicket && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <p className="text-sm text-red-800">
              <strong>Acceso denegado:</strong> No tienes permisos para ver este ticket.
            </p>
          </CardContent>
        </Card>
      )}

      {isEndUser && isOwnTicket && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <p className="text-sm text-blue-800">
              <strong>Vista de Usuario:</strong> Puedes ver y comentar en tu ticket. Solo técnicos y administradores pueden cambiar el estado.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-gray-900">{ticket.id}</h1>
              <Badge className={getPrioridadColor(ticket.prioridad)}>
                {prioridadLabels[ticket.prioridad]}
              </Badge>
              <Badge className={
                ticket.tipo === 'incidente' ? 'bg-red-50 text-red-700 border-red-200' :
                  ticket.tipo === 'solicitud' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    'bg-orange-50 text-orange-700 border-orange-200'
              }>
                <FileText className="w-3 h-3 mr-1" />
                {tipoLabels[ticket.tipo]}
              </Badge>
              {isOwnTicket && (
                <Badge variant="outline" className="border-blue-300 text-blue-700">
                  Tu ticket
                </Badge>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-1">{ticket.titulo}</p>
          </div>
        </div>

        {/* Controles de estado - solo para técnicos/admins */}
        {canChangeStatus && (
          <div className="flex gap-2">
            <Select value={estado} onValueChange={(v) => setEstado(v as TicketStatus)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="abierto">Abierto</SelectItem>
                <SelectItem value="en_progreso">En Progreso</SelectItem>
                <SelectItem value="resuelto">Resuelto</SelectItem>
                <SelectItem value="cerrado">Cerrado</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleGuardarCambios}>Guardar Cambios</Button>
          </div>
        )}

        {/* Solo mostrar estado actual para usuarios finales */}
        {!canChangeStatus && (
          <Badge className="text-base py-2 px-4">
            Estado: {estadoLabels[ticket.estado]}
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna Principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Descripción */}
          <Card>
            <CardHeader>
              <CardTitle>Descripción del Incidente</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{ticket.descripcion}</p>
            </CardContent>
          </Card>

          {/* Timeline / Comentarios */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Actividad y Comentarios
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Comentarios existentes */}
              <div className="space-y-4">
                {ticket.comentarios.map((comentario) => (
                  <div key={comentario.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-gray-900">{comentario.autor}</span>
                        <span className="text-xs text-gray-500">
                          {comentario.fecha.toLocaleString('es-ES', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{comentario.texto}</p>
                    </div>
                  </div>
                ))}

                {ticket.comentarios.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No hay comentarios aún.
                  </p>
                )}
              </div>

              {/* Nuevo comentario - solo si tiene permisos */}
              {canComment ? (
                <div className="space-y-2 pt-4 border-t">
                  <Textarea
                    placeholder="Agregar un comentario o actualización..."
                    value={nuevoComentario}
                    onChange={(e) => setNuevoComentario(e.target.value)}
                    rows={3}
                  />
                  <div className="flex justify-end">
                    <Button onClick={handleAgregarComentario} disabled={!nuevoComentario.trim()}>
                      Agregar Comentario
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500 text-center py-4">
                    No tienes permisos para comentar en este ticket.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
          {/* Encuesta de satisfacción - solo para el solicitante en tickets resueltos/cerrados */}
          {isOwnTicket &&
            (ticket.estado === 'resuelto' || ticket.estado === 'cerrado') &&
            !ticket.satisfaccion && (
              <SatisfactionSurvey
                ticket={ticket}
                onSubmit={handleSatisfactionSubmit}
              />
            )}
        </div>

        {/* Columna Lateral - Información */}
        <div className="space-y-6">
          {/* Información General */}
          <Card>
            <CardHeader>
              <CardTitle>Detalles del Ticket</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <User className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Solicitante</p>
                    <p className="text-sm text-gray-900">{ticket.solicitante}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Correo Solicitante</p>
                    <p className="text-sm text-gray-900">{ticket.correoSolicitante}</p>
                  </div>
                </div>

                {/* Asignación - solo editable para técnicos/admins */}
                {canAssign ? (
                  <div className="flex items-start gap-2">
                    <User className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">Asignar a</p>
                      <Select value={asignado || 'sin_asignar'} onValueChange={(v) => setAsignado(v === 'sin_asignar' ? '' : v)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Sin asignar" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sin_asignar">Sin asignar</SelectItem>
                          <SelectItem value="Técnico 1">Técnico 1</SelectItem>
                          <SelectItem value="Técnico 2">Técnico 2</SelectItem>
                          <SelectItem value="Técnico 3">Técnico 3</SelectItem>
                          <SelectItem value="Admin">Administrador</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ) : ticket.asignado && (
                  <div className="flex items-start gap-2">
                    <User className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Asignado a</p>
                      <p className="text-sm text-gray-900">{ticket.asignado}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2">
                  <Tag className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Categoría</p>
                    <p className="text-sm text-gray-900">{categorias[ticket.categoria]}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Fecha de creación</p>
                    <p className="text-sm text-gray-900">
                      {ticket.fechaCreacion.toLocaleString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Estado</p>
                    <p className="text-sm text-gray-900">{estadoLabels[ticket.estado]}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SLA y Tiempos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                SLA y Tiempos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">Tiempo de Respuesta</span>
                  <span className="text-sm text-gray-900">
                    {tiempoRespuesta ? `${tiempoRespuesta} min` : 'Pendiente'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  {tiempoRespuesta && (
                    <div
                      className={`h-full ${tiempoRespuesta <= ticket.slaRespuesta
                        ? 'bg-green-500'
                        : 'bg-red-500'
                        }`}
                      style={{
                        width: `${Math.min((tiempoRespuesta / ticket.slaRespuesta) * 100, 100)}%`
                      }}
                    ></div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  SLA: {ticket.slaRespuesta} minutos
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">Tiempo de Resolución</span>
                  <span className="text-sm text-gray-900">
                    {tiempoResolucion ? `${tiempoResolucion} hrs` : 'En progreso'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  {tiempoResolucion && (
                    <div
                      className={`h-full ${tiempoResolucion <= ticket.slaResolucion
                        ? 'bg-green-500'
                        : 'bg-red-500'
                        }`}
                      style={{
                        width: `${Math.min((tiempoResolucion / ticket.slaResolucion) * 100, 100)}%`
                      }}
                    ></div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  SLA: {ticket.slaResolucion} horas
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Satisfacción */}
          {ticket.satisfaccion && (
            <Card>
              <CardHeader>
                <CardTitle>Satisfacción del Usuario</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl mb-2">
                    {ticket.satisfaccion}/5 ⭐
                  </div>
                  <p className="text-sm text-gray-500">
                    {ticket.satisfaccion >= 4 ? 'Excelente' : ticket.satisfaccion >= 3 ? 'Bueno' : 'Necesita mejorar'}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
