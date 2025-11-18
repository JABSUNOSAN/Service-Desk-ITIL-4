import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'; // <-- RUTA CORREGIDA
import { Button } from './ui/button'; // <-- RUTA CORREGIDA
import { Input } from './ui/input'; // <-- RUTA CORREGIDA
import { Textarea } from './ui/textarea'; // <-- RUTA CORREGIDA
import { Label } from './ui/label'; // <-- RUTA CORREGIDA
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'; // <-- RUTA CORREGIDA
import { categorias, slaConfig } from '../lib/mockData'; // <-- RUTA CORREGIDA
import { TicketCategory, TicketPriority, TicketType, Ticket } from '../App'; // <-- RUTA CORREGIDA
import { AlertCircle, FileText, AlertTriangle } from 'lucide-react';
import { sendEmailNotification } from '../lib/notificationService'; // <-- RUTA CORREGIDA
import { toast } from 'sonner';

interface NewTicketFormProps {
  onSuccess: () => void;
  onAdd: (ticket: Ticket) => void;
}

export function NewTicketForm({ onSuccess, onAdd }: NewTicketFormProps) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [tipo, setTipo] = useState<TicketType | ''>('');
  const [categoria, setCategoria] = useState<TicketCategory | ''>('');
  const [prioridad, setPrioridad] = useState<TicketPriority | ''>('');
  const [solicitante, setSolicitante] = useState('');
  const [correoSolicitante, setCorreoSolicitante] = useState(''); // <-- NUEVO ESTADO

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !titulo ||
      !descripcion ||
      !tipo ||
      !categoria ||
      !prioridad ||
      !solicitante ||
      !correoSolicitante // <-- VALIDACIÓN AÑADIDA
    ) {
      toast.error("Por favor complete todos los campos obligatorios."); // <-- REEMPLAZO DE ALERT
      return;
    }

    // @ts-ignore
    if (!(categoria in slaConfig)) {
      toast.error("Categoría seleccionada no válida."); // <-- REEMPLAZO DE ALERT
      return;
    }

    // @ts-ignore
    const sla = slaConfig[categoria];
    const newTicket: Ticket = {
      id: `TKT-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
      titulo,
      descripcion,
      tipo,
      categoria,
      prioridad,
      estado: 'abierto',
      solicitante,
      correoSolicitante, // <-- CAMPO AÑADIDO
      fechaCreacion: new Date(),
      slaRespuesta: sla.respuesta,
      slaResolucion: sla.resolucion,
      comentarios: [],
    };

    onAdd(newTicket);
    sendEmailNotification(newTicket, "CREATED"); // <-- REEMPLAZO DE ALERT
    onSuccess();
  };

  const categoriasAgrupadas = {
    'Aplicación': [
      'aplicacion_acceso_pagina',
      'aplicacion_intranet',
      'aplicacion_software',
      'aplicacion_licencias',
    ],
    'Conectividad': [
      'conectividad_cableada',
      'conectividad_inalambrica',
      'conectividad_correo',
    ],
    'Equipo': ['equipo_perifericos', 'equipo_hardware'],
    'Usuario': ['usuario_dominio', 'usuario_correo', 'usuario_aplicaciones'],
    'Contraseña': [
      'contrasena_perdida',
      'contrasena_phishing',
      'contrasena_debil',
    ],
    'Solicitud': [
      'solicitud_actualizacion',
      'solicitud_configuracion',
      'solicitud_licenciamiento',
    ],
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Crear Nuevo Ticket</CardTitle>
          <CardDescription>
            Complete el formulario para reportar un incidente, solicitud o
            problema según ITIL 4
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* SECCIÓN MODIFICADA (AHORA ES UN GRID) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="solicitante">Solicitante *</Label>
                <Input
                  id="solicitante"
                  placeholder="Nombre completo"
                  value={solicitante}
                  onChange={(e) => setSolicitante(e.target.value)}
                  required
                />
              </div>

              {/* CAMPO DE CORREO AÑADIDO */}
              <div className="space-y-2">
                <Label htmlFor="correo">Correo Electrónico *</Label>
                <Input
                  id="correo"
                  type="email"
                  placeholder="usuario@techservices.com"
                  value={correoSolicitante}
                  onChange={(e) => setCorreoSolicitante(e.target.value)}
                  required
                />
              </div>
            </div>


            {/* Tipo de Ticket - NUEVA SECCIÓN */}
            <div className="space-y-2">
              <Label htmlFor="tipo">Tipo de Ticket (ITIL 4) *</Label>
              <Select value={tipo} onValueChange={(v) => setTipo(v as TicketType)} required>
                <SelectTrigger id="tipo">
                  <SelectValue placeholder="Seleccione el tipo de ticket" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="incidente">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <div>
                        <div>Incidente</div>
                        <div className="text-xs text-gray-500">
                          Interrupción no planificada del servicio
                        </div>
                      </div>
                    </div>
                  </SelectItem>
                  <SelectItem value="solicitud">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <div>
                        <div>Solicitud de Servicio</div>
                        <div className="text-xs text-gray-500">
                          Petición de un usuario para algo nuevo
                        </div>
                      </div>
                    </div>
                  </SelectItem>
                  <SelectItem value="problema">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      <div>
                        <div>Problema</div>
                        <div className="text-xs text-gray-500">
                          Causa raíz de uno o más incidentes
                        </div>
                      </div>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              {tipo && (
                <p className="text-xs text-gray-500">
                  {tipo === "incidente" &&
                    "💡 Un incidente es cualquier evento que causa una interrupción o degradación del servicio."}
                  {tipo === "solicitud" &&
                    "💡 Una solicitud es una petición de información, acceso, configuración o instalación."}
                  {tipo === "problema" &&
                    "💡 Un problema es la causa subyacente de múltiples incidentes recurrentes."}
                </p>
              )}
            </div>

            {/* Título */}
            <div className="space-y-2">
              <Label htmlFor="titulo">Título del {tipo || "Ticket"} *</Label>
              <Input
                id="titulo"
                placeholder="Resumen breve del problema o solicitud"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                required
              />
            </div>

            {/* Descripción */}
            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción Detallada *</Label>
              <Textarea
                id="descripcion"
                placeholder="Describa el problema o solicitud con el mayor detalle posible..."
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows={5}
                required
              />
              <p className="text-xs text-gray-500">
                Incluya información como: ¿Cuándo ocurrió? ¿Qué estaba haciendo?
                ¿Mensajes de error?
              </p>
            </div>

            {/* Categoría */}
            <div className="space-y-2">
              <Label htmlFor="categoria">Categoría *</Label>
              <Select
                value={categoria}
                onValueChange={(v) => setCategoria(v as TicketCategory)}
                required
              >
                <SelectTrigger id="categoria">
                  <SelectValue placeholder="Seleccione una categoría" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(categoriasAgrupadas).map(([grupo, items]) => (
                    <div key={grupo}>
                      <div className="px-2 py-1.5 text-xs text-gray-500">
                        {grupo}
                      </div>
                      {items.map((item) => (
                        <SelectItem key={item} value={item}>
                          {/* @ts-ignore */}
                          {categorias[item as TicketCategory]}
                        </SelectItem>
                      ))}
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Prioridad */}
            <div className="space-y-2">
              <Label htmlFor="prioridad">Prioridad *</Label>
              <Select
                value={prioridad}
                onValueChange={(v) => setPrioridad(v as TicketPriority)}
                required
              >
                <SelectTrigger id="prioridad">
                  <SelectValue placeholder="Seleccione la prioridad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="baja">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      Baja - No afecta el trabajo inmediato
                    </div>
                  </SelectItem>
                  <SelectItem value="media">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      Media - Afecta el trabajo pero hay alternativas
                    </div>
                  </SelectItem>
                  <SelectItem value="alta">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                      Alta - Impide realizar tareas importantes
                    </div>
                  </SelectItem>
                  <SelectItem value="critica">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      Crítica - Bloquea completamente el trabajo
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* SLA Estimado */}
            {categoria && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="text-sm text-blue-900 mb-2">
                  Tiempos de Atención Estimados (SLA)
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-blue-700">Tiempo de Respuesta</p>
                    <p className="text-blue-900">
                      {categoria.startsWith("conectividad")
                        ? "15 minutos"
                        : categoria.startsWith("usuario") ||
                          categoria.startsWith("contrasena")
                          ? "30 minutos"
                          : categoria.startsWith("aplicacion")
                            ? "1 hora"
                            : categoria.startsWith("equipo")
                              ? "2 horas"
                              : "4 horas"}
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-700">Tiempo de Resolución</p>
                    <p className="text-blue-900">
                      {categoria.startsWith("conectividad")
                        ? "2 horas"
                        : categoria.startsWith("usuario") ||
                          categoria.startsWith("contrasena")
                          ? "4 horas"
                          : categoria.startsWith("aplicacion")
                            ? "8 horas"
                            : categoria.startsWith("equipo")
                              ? "24 horas"
                              : "48 horas"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Botones */}
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button type="button" variant="outline" onClick={onSuccess}>
                Cancelar
              </Button>
              <Button type="submit">Crear Ticket</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}