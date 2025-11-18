import { useState } from 'react';
import { User, Plus, Edit, Trash2, Shield, UserCircle, Mail } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { UserRole } from '../types/auth.types';

interface Usuario {
    id: string;
    nombre: string;
    email: string;
    rol: UserRole;
    activo: boolean;
    fechaCreacion: Date;
}

export const UserManagement = () => {
    // Estado inicial con usuarios de ejemplo
    const [usuarios, setUsuarios] = useState<Usuario[]>([
        {
            id: '1',
            nombre: 'Administrador',
            email: 'admin@techservices.com',
            rol: 'ADMINISTRADOR',
            activo: true,
            fechaCreacion: new Date('2024-01-15')
        },
        {
            id: '2',
            nombre: 'Soporte',
            email: 'soporte@techservices.com',
            rol: 'TECNICO',
            activo: true,
            fechaCreacion: new Date('2024-02-20')
        },
        {
            id: '3',
            nombre: 'Juan Pérez',
            email: 'juan@techservices.com',
            rol: 'USUARIO_FINAL',
            activo: true,
            fechaCreacion: new Date('2024-03-10')
        }
    ]);

    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<Usuario | null>(null);

    // Formulario
    const [formNombre, setFormNombre] = useState('');
    const [formEmail, setFormEmail] = useState('');
    const [formRol, setFormRol] = useState<UserRole>('USUARIO_FINAL');
    const [formPassword, setFormPassword] = useState('');

    const handleOpenDialog = (usuario?: Usuario) => {
        if (usuario) {
            // Modo edición
            setEditingUser(usuario);
            setFormNombre(usuario.nombre);
            setFormEmail(usuario.email);
            setFormRol(usuario.rol);
            setFormPassword('');
        } else {
            // Modo creación
            setEditingUser(null);
            setFormNombre('');
            setFormEmail('');
            setFormRol('USUARIO_FINAL');
            setFormPassword('');
        }
        setDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setDialogOpen(false);
        setEditingUser(null);
        setFormNombre('');
        setFormEmail('');
        setFormRol('USUARIO_FINAL');
        setFormPassword('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validaciones
        if (!formNombre.trim() || !formEmail.trim()) {
            alert('Por favor completa todos los campos obligatorios');
            return;
        }

        if (!editingUser && !formPassword.trim()) {
            alert('La contraseña es obligatoria para nuevos usuarios');
            return;
        }

        if (editingUser) {
            // Actualizar usuario existente
            setUsuarios(prevUsuarios =>
                prevUsuarios.map(u =>
                    u.id === editingUser.id
                        ? { ...u, nombre: formNombre, email: formEmail, rol: formRol }
                        : u
                )
            );
            alert(`Usuario ${formNombre} actualizado exitosamente`);
        } else {
            // Crear nuevo usuario
            const nuevoUsuario: Usuario = {
                id: `user-${Date.now()}`,
                nombre: formNombre,
                email: formEmail,
                rol: formRol,
                activo: true,
                fechaCreacion: new Date()
            };
            setUsuarios(prevUsuarios => [...prevUsuarios, nuevoUsuario]);
            alert(`Usuario ${formNombre} creado exitosamente con contraseña: ${formPassword}`);
        }

        handleCloseDialog();
    };

    const handleDeleteUser = (usuario: Usuario) => {
        if (usuario.rol === 'ADMINISTRADOR') {
            alert('No puedes eliminar usuarios administradores');
            return;
        }

        if (confirm(`¿Estás seguro de eliminar al usuario ${usuario.nombre}?`)) {
            setUsuarios(prevUsuarios => prevUsuarios.filter(u => u.id !== usuario.id));
            alert(`Usuario ${usuario.nombre} eliminado exitosamente`);
        }
    };

    const handleToggleStatus = (usuario: Usuario) => {
        setUsuarios(prevUsuarios =>
            prevUsuarios.map(u =>
                u.id === usuario.id ? { ...u, activo: !u.activo } : u
            )
        );
    };

    const getRolBadge = (rol: UserRole) => {
        switch (rol) {
            case 'ADMINISTRADOR':
                return <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                    <Shield className="w-3 h-3 mr-1" />
                    Administrador
                </Badge>;
            case 'TECNICO':
                return <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                    <UserCircle className="w-3 h-3 mr-1" />
                    Técnico
                </Badge>;
            case 'USUARIO_FINAL':
                return <Badge className="bg-gray-100 text-gray-800 border-gray-200">
                    <User className="w-3 h-3 mr-1" />
                    Usuario Final
                </Badge>;
        }
    };

    const getRolLabel = (rol: UserRole) => {
        switch (rol) {
            case 'ADMINISTRADOR': return 'Administrador';
            case 'TECNICO': return 'Técnico';
            case 'USUARIO_FINAL': return 'Usuario Final';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header con botón de crear */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Gestión de Usuarios</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Administra los usuarios del sistema y sus permisos
                    </p>
                </div>

                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                        <Button onClick={() => handleOpenDialog()} className="gap-2">
                            <Plus className="w-4 h-4" />
                            Crear Usuario
                        </Button>
                    </DialogTrigger>

                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>
                                {editingUser ? 'Editar Usuario' : 'Crear Nuevo Usuario'}
                            </DialogTitle>
                            <DialogDescription>
                                {editingUser
                                    ? 'Modifica los datos del usuario. Los campos con * son obligatorios.'
                                    : 'Completa la información del nuevo usuario. Los campos con * son obligatorios.'}
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="nombre">Nombre completo *</Label>
                                <Input
                                    id="nombre"
                                    placeholder="Ej: Juan Pérez"
                                    value={formNombre}
                                    onChange={(e) => setFormNombre(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Correo electrónico *</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="usuario@techservices.com"
                                    value={formEmail}
                                    onChange={(e) => setFormEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="rol">Rol *</Label>
                                <Select value={formRol} onValueChange={(value) => setFormRol(value as UserRole)}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="USUARIO_FINAL">Usuario Final</SelectItem>
                                        <SelectItem value="TECNICO">Técnico</SelectItem>
                                        <SelectItem value="ADMINISTRADOR">Administrador</SelectItem>
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-gray-500">
                                    {formRol === 'ADMINISTRADOR' && 'Acceso total al sistema, puede crear usuarios'}
                                    {formRol === 'TECNICO' && 'Puede gestionar y asignar tickets'}
                                    {formRol === 'USUARIO_FINAL' && 'Solo puede crear y ver sus propios tickets'}
                                </p>
                            </div>

                            {!editingUser && (
                                <div className="space-y-2">
                                    <Label htmlFor="password">Contraseña *</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Mínimo 6 caracteres"
                                        value={formPassword}
                                        onChange={(e) => setFormPassword(e.target.value)}
                                        required
                                        minLength={6}
                                    />
                                </div>
                            )}

                            {editingUser && (
                                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                    <p className="text-xs text-blue-800">
                                        <strong>Nota:</strong> Para cambiar la contraseña, usa la función "Restablecer contraseña" desde la lista de usuarios.
                                    </p>
                                </div>
                            )}

                            <div className="flex justify-end gap-2 pt-4">
                                <Button type="button" variant="outline" onClick={handleCloseDialog}>
                                    Cancelar
                                </Button>
                                <Button type="submit">
                                    {editingUser ? 'Guardar Cambios' : 'Crear Usuario'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Estadísticas */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-gray-900">{usuarios.length}</p>
                            <p className="text-sm text-gray-500 mt-1">Total Usuarios</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-purple-600">
                                {usuarios.filter(u => u.rol === 'ADMINISTRADOR').length}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">Administradores</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-blue-600">
                                {usuarios.filter(u => u.rol === 'TECNICO').length}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">Técnicos</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-gray-600">
                                {usuarios.filter(u => u.rol === 'USUARIO_FINAL').length}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">Usuarios Finales</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Lista de usuarios */}
            <Card>
                <CardHeader>
                    <CardTitle>Usuarios del Sistema</CardTitle>
                    <CardDescription>
                        {usuarios.length} usuarios registrados
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {usuarios.map(usuario => (
                            <div
                                key={usuario.id}
                                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                                        <User className="w-6 h-6 text-blue-600" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-sm font-medium text-gray-900">{usuario.nombre}</h3>
                                            {getRolBadge(usuario.rol)}
                                            {!usuario.activo && (
                                                <Badge variant="outline" className="border-red-300 text-red-700">
                                                    Inactivo
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <Mail className="w-3 h-3" />
                                                {usuario.email}
                                            </span>
                                            <span>
                                                Creado: {usuario.fechaCreacion.toLocaleDateString('es-ES')}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleOpenDialog(usuario)}
                                    >
                                        <Edit className="w-4 h-4" />
                                    </Button>

                                    {usuario.rol !== 'ADMINISTRADOR' && (
                                        <>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleToggleStatus(usuario)}
                                            >
                                                {usuario.activo ? 'Desactivar' : 'Activar'}
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleDeleteUser(usuario)}
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Información de permisos */}
            <Card>
                <CardHeader>
                    <CardTitle>Permisos por Rol</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 border rounded-lg">
                            <div className="flex items-center gap-2 mb-3">
                                <Shield className="w-5 h-5 text-purple-600" />
                                <h4 className="font-medium text-gray-900">Administrador</h4>
                            </div>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>✓ Crear y gestionar usuarios</li>
                                <li>✓ Ver todos los tickets</li>
                                <li>✓ Asignar tickets</li>
                                <li>✓ Cambiar estados</li>
                                <li>✓ Acceso total al sistema</li>
                            </ul>
                        </div>

                        <div className="p-4 border rounded-lg">
                            <div className="flex items-center gap-2 mb-3">
                                <UserCircle className="w-5 h-5 text-blue-600" />
                                <h4 className="font-medium text-gray-900">Técnico</h4>
                            </div>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>✗ Crear usuarios</li>
                                <li>✓ Ver todos los tickets</li>
                                <li>✓ Asignar tickets</li>
                                <li>✓ Cambiar estados</li>
                                <li>✓ Crear tickets</li>
                            </ul>
                        </div>

                        <div className="p-4 border rounded-lg">
                            <div className="flex items-center gap-2 mb-3">
                                <User className="w-5 h-5 text-gray-600" />
                                <h4 className="font-medium text-gray-900">Usuario Final</h4>
                            </div>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>✗ Crear usuarios</li>
                                <li>✓ Ver solo sus tickets</li>
                                <li>✗ Asignar tickets</li>
                                <li>✗ Cambiar estados</li>
                                <li>✓ Crear tickets</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
