import { useQuery } from '@tanstack/react-query';
import type { User } from '../../types';
import { Shield, UserCheck, Users } from 'lucide-react';

const C = { bg: '#0C0C0C', surface: '#141414', white: '#fff', muted: '#666', border: 'rgba(255,255,255,0.07)', red: '#FF3030', green: '#22CC66', blue: '#3B82F6', yellow: '#FFD600' };

// Adjust this import if your users API is somewhere else
import api from '../../api/client';
const getUsers = () => api.get<User[]>('/users');

const roleConfig: Record<User['role'], { label: string; color: string; Icon: typeof Shield }> = {
  ADMIN:    { label: 'Admin',    color: C.red,    Icon: Shield },
  MANAGER:  { label: 'Manager',  color: C.yellow, Icon: UserCheck },
  EMPLEADO: { label: 'Empleado', color: C.blue,   Icon: Users },
};

export default function UsersPage() {
  const { data: users = [], isLoading } = useQuery({ queryKey: ['users'], queryFn: () => getUsers().then(r => r.data) });

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ color: C.white, fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Usuarios</h1>
        <p style={{ color: C.muted, fontSize: 14 }}>{users.length} usuarios registrados</p>
      </div>

      {isLoading ? <div style={{ color: C.muted, fontSize: 14 }}>Cargando...</div> : (
        <div style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                {['Usuario', 'Email', 'Rol', 'Estado', 'Miembro desde'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1.2 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => {
                const cfg = roleConfig[u.role];
                const Icon = cfg.Icon;
                return (
                  <tr key={u.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 36, height: 36, background: '#1A1A1A', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ color: C.white, fontSize: 14, fontWeight: 800 }}>{u.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <span style={{ color: C.white, fontSize: 14, fontWeight: 600 }}>{u.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 13 }}>{u.email}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: `${cfg.color}18`, color: cfg.color, borderRadius: 8, padding: '4px 10px', fontSize: 11, fontWeight: 700 }}>
                        <Icon size={11} /> {cfg.label}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: u.active ? `${C.green}18` : `${C.muted}18`, color: u.active ? C.green : C.muted, borderRadius: 8, padding: '4px 10px', fontSize: 11, fontWeight: 700 }}>
                        {u.active ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 13 }}>{new Date(u.createdAt).toLocaleDateString('es-CO')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {users.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: C.muted, fontSize: 14 }}>No hay usuarios registrados</div>}
        </div>
      )}
    </div>
  );
}