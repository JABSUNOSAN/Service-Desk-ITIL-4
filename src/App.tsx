import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { usePermissions } from './hooks/usePermissions';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { TicketList } from './components/TicketList';
import { TicketDetail } from './components/TicketDetail';
import { NewTicketForm } from './components/NewTicketForm';
import { Analytics } from './components/Analytics';
import { Login } from './components/Login';
import { UserManagement } from './components/UserManagement';
import { mockTickets } from './lib/mockData';
import { Toaster } from './components/ui/sonner';

export type TicketStatus = 'abierto' | 'en_progreso' | 'resuelto' | 'cerrado';
export type TicketPriority = 'critica' | 'alta' | 'media' | 'baja';
export type TicketType = 'incidente' | 'solicitud' | 'problema';
export type TicketCategory =
  | 'aplicacion_acceso_pagina'
  | 'aplicacion_intranet'
  | 'aplicacion_software'
  | 'aplicacion_licencias'
  | 'conectividad_cableada'
  | 'conectividad_inalambrica'
  | 'conectividad_correo'
  | 'equipo_perifericos'
  | 'equipo_hardware'
  | 'usuario_dominio'
  | 'usuario_correo'
  | 'usuario_aplicaciones'
  | 'contrasena_perdida'
  | 'contrasena_phishing'
  | 'contrasena_debil'
  | 'solicitud_actualizacion'
  | 'solicitud_configuracion'
  | 'solicitud_licenciamiento';

export interface Ticket {
  id: string;
  titulo: string;
  descripcion: string;
  tipo: TicketType;
  categoria: TicketCategory;
  prioridad: TicketPriority;
  estado: TicketStatus;
  solicitante: string;
  correoSolicitante: string;
  asignado?: string;
  fechaCreacion: Date;
  fechaRespuesta?: Date;
  fechaResolucion?: Date;
  slaRespuesta: number;
  slaResolucion: number;
  satisfaccion?: number;
  comentarios: Array<{
    id: string;
    autor: string;
    texto: string;
    fecha: Date;
  }>;
}

type View = 'dashboard' | 'tickets' | 'analytics' | 'new-ticket' | 'user-management';

function AppContent() {
  const { user } = useAuth();
  const { isEndUser } = usePermissions();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  // Inicializar tickets desde localStorage o usar mockTickets
  const [tickets, setTickets] = useState<Ticket[]>(() => {
    const savedTickets = localStorage.getItem('tickets');
    if (savedTickets) {
      try {
        const parsed = JSON.parse(savedTickets);
        // Convertir strings de fecha de vuelta a Date objects
        return parsed.map((ticket: any) => ({
          ...ticket,
          fechaCreacion: new Date(ticket.fechaCreacion),
          fechaRespuesta: ticket.fechaRespuesta ? new Date(ticket.fechaRespuesta) : undefined,
          fechaResolucion: ticket.fechaResolucion ? new Date(ticket.fechaResolucion) : undefined,
          comentarios: ticket.comentarios.map((c: any) => ({
            ...c,
            fecha: new Date(c.fecha)
          }))
        }));
      } catch (error) {
        console.error('Error al cargar tickets desde localStorage:', error);
        return mockTickets;
      }
    }
    return mockTickets;
  });

  // Función helper para actualizar tickets y guardar en localStorage
  const updateTickets = (updater: Ticket[] | ((prev: Ticket[]) => Ticket[])) => {
    setTickets((prev) => {
      const updated = typeof updater === 'function' ? updater(prev) : updater;
      localStorage.setItem('tickets', JSON.stringify(updated));
      return updated;
    });
  };

  // Filtrar tickets según rol del usuario
  const visibleTickets = isEndUser
    ? tickets.filter(ticket => ticket.correoSolicitante === user?.email)
    : tickets;

  const handleViewChange = (view: View) => {
    // Control de acceso basado en roles
    if (view === 'user-management' && user?.rol !== 'ADMINISTRADOR') {
      alert('No tienes permisos para acceder a esta sección');
      return;
    }

    setCurrentView(view);
    setSelectedTicket(null);
  };

  const handleTicketSelect = (ticket: Ticket) => {
    setSelectedTicket(ticket);
  };

  const handleBackToList = () => {
    setSelectedTicket(null);
  };

  const handleUpdateTicket = (updatedTicket: Ticket) => {
    updateTickets(prevTickets =>
      prevTickets.map(ticket =>
        ticket.id === updatedTicket.id ? updatedTicket : ticket
      )
    );
    setSelectedTicket(updatedTicket);
  };

  const handleAddTicket = (newTicket: Ticket) => {
    updateTickets(prevTickets => [newTicket, ...prevTickets]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} onViewChange={handleViewChange} />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {currentView === 'dashboard' && (
          <Dashboard tickets={visibleTickets} onViewChange={handleViewChange} />
        )}

        {currentView === 'tickets' && !selectedTicket && (
          <TicketList tickets={visibleTickets} onTicketSelect={handleTicketSelect} />
        )}

        {currentView === 'tickets' && selectedTicket && (
          <TicketDetail
            ticket={selectedTicket}
            onBack={handleBackToList}
            onUpdate={handleUpdateTicket}
            currentUser={user?.nombre || ''}
          />
        )}

        {currentView === 'analytics' && <Analytics tickets={visibleTickets} />}

        {currentView === 'new-ticket' && (
          <NewTicketForm
            onSuccess={() => handleViewChange('tickets')}
            onAdd={handleAddTicket}
          />
        )}

        {currentView === 'user-management' && user?.rol === 'ADMINISTRADOR' && (
          <UserManagement />
        )}
      </main>
      <Toaster richColors />
    </div>
  );
}

function AppWrapper() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <>
        <Login />
        <Toaster richColors />
      </>
    );
  }

  return <AppContent />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppWrapper />
    </AuthProvider>
  );
}
