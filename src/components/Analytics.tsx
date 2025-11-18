import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Ticket } from '../App';

interface AnalyticsProps {
  tickets: Ticket[];
}

export function Analytics({ tickets }: AnalyticsProps) {
  // Datos para gráfico de tickets por categoría
  const ticketsPorCategoria = tickets.reduce((acc, ticket) => {
    const categoria = ticket.categoria.split('_')[0];
    const categoriaLabel = categoria.charAt(0).toUpperCase() + categoria.slice(1);
    const existing = acc.find(item => item.name === categoriaLabel);
    if (existing) {
      existing.cantidad += 1;
    } else {
      acc.push({ name: categoriaLabel, cantidad: 1 });
    }
    return acc;
  }, [] as Array<{ name: string; cantidad: number }>);

  // Datos para gráfico de estado
  const ticketsPorEstado = [
    { name: 'Abierto', value: tickets.filter(t => t.estado === 'abierto').length, color: '#3B82F6' },
    { name: 'En Progreso', value: tickets.filter(t => t.estado === 'en_progreso').length, color: '#8B5CF6' },
    { name: 'Resuelto', value: tickets.filter(t => t.estado === 'resuelto').length, color: '#10B981' },
    { name: 'Cerrado', value: tickets.filter(t => t.estado === 'cerrado').length, color: '#6B7280' },
  ];

  // Datos para gráfico de prioridad
  const ticketsPorPrioridad = [
    { name: 'Crítica', cantidad: tickets.filter(t => t.prioridad === 'critica').length, color: '#EF4444' },
    { name: 'Alta', cantidad: tickets.filter(t => t.prioridad === 'alta').length, color: '#F97316' },
    { name: 'Media', cantidad: tickets.filter(t => t.prioridad === 'media').length, color: '#EAB308' },
    { name: 'Baja', cantidad: tickets.filter(t => t.prioridad === 'baja').length, color: '#10B981' },
  ];

  // Simular datos de tendencia mensual
  const tendenciaMensual = [
    { mes: 'Jun', tickets: 45, resueltos: 38 },
    { mes: 'Jul', tickets: 52, resueltos: 44 },
    { mes: 'Ago', tickets: 48, resueltos: 42 },
    { mes: 'Sep', tickets: 61, resueltos: 55 },
    { mes: 'Oct', tickets: 58, resueltos: 51 },
    { mes: 'Nov', tickets: 35, resueltos: 30 },
  ];

  // Cumplimiento SLA
  const cumplimientoSLA = [
    { categoria: 'Conectividad', cumplimiento: 95 },
    { categoria: 'Usuario', cumplimiento: 88 },
    { categoria: 'Aplicación', cumplimiento: 82 },
    { categoria: 'Hardware', cumplimiento: 76 },
    { categoria: 'Solicitudes', cumplimiento: 91 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Análisis y Reportes</h1>
        <p className="text-gray-600">Métricas e indicadores de la Mesa de Servicios ITIL 4</p>
      </div>

      {/* Gráficos Principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tickets por Categoría */}
        <Card>
          <CardHeader>
            <CardTitle>Incidentes por Categoría</CardTitle>
            <CardDescription>Distribución de tickets según tipo de incidente</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ticketsPorCategoria}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="cantidad" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Tickets por Estado */}
        <Card>
          <CardHeader>
            <CardTitle>Estado de Tickets</CardTitle>
            <CardDescription>Distribución actual de tickets por estado</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ticketsPorEstado}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {ticketsPorEstado.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tendencia y SLA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tendencia Mensual */}
        <Card>
          <CardHeader>
            <CardTitle>Tendencia Mensual</CardTitle>
            <CardDescription>Tickets creados vs resueltos por mes</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={tendenciaMensual}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="tickets" stroke="#3B82F6" name="Creados" strokeWidth={2} />
                <Line type="monotone" dataKey="resueltos" stroke="#10B981" name="Resueltos" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Cumplimiento SLA */}
        <Card>
          <CardHeader>
            <CardTitle>Cumplimiento SLA por Categoría</CardTitle>
            <CardDescription>Porcentaje de cumplimiento de acuerdos de nivel de servicio</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cumplimientoSLA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="categoria" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="cumplimiento" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tickets por Prioridad */}
      <Card>
        <CardHeader>
          <CardTitle>Distribución por Prioridad</CardTitle>
          <CardDescription>Cantidad de tickets según nivel de prioridad</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ticketsPorPrioridad}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="cantidad">
                {ticketsPorPrioridad.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* KPIs Detallados */}
      <Card>
        <CardHeader>
          <CardTitle>Indicadores Clave de Rendimiento (KPIs)</CardTitle>
          <CardDescription>Métricas operativas y de mejora continua según ITIL 4</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Tiempo Promedio de Respuesta</p>
              <p className="text-2xl text-gray-900">32 min</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-gray-500">Meta: 30 min</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Tiempo Promedio de Resolución</p>
              <p className="text-2xl text-gray-900">6.8 hrs</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
              <p className="text-xs text-gray-500">Meta: 8 hrs</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Primera Llamada Resueltos</p>
              <p className="text-2xl text-gray-900">68%</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '68%' }}></div>
              </div>
              <p className="text-xs text-gray-500">Meta: 75%</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Tickets Reabiertos</p>
              <p className="text-2xl text-gray-900">2.3%</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
              <p className="text-xs text-gray-500">Meta: &lt;5%</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Satisfacción del Usuario</p>
              <p className="text-2xl text-gray-900">4.3/5</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '86%' }}></div>
              </div>
              <p className="text-xs text-gray-500">Meta: 4.5/5</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Tickets Escalados</p>
              <p className="text-2xl text-gray-900">12%</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '70%' }}></div>
              </div>
              <p className="text-xs text-gray-500">Meta: &lt;10%</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Backlog Actual</p>
              <p className="text-2xl text-gray-900">14</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '88%' }}></div>
              </div>
              <p className="text-xs text-gray-500">Meta: &lt;20</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Incidentes Recurrentes</p>
              <p className="text-2xl text-gray-900">8%</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <p className="text-xs text-gray-500">Meta: &lt;5%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}