import { useQuery } from '@tanstack/react-query';
import type { User } from '../../types';
import { Shield, UserCheck, Users } from 'lucide-react';
import api from '../../api/client';

const getUsers = () => api.get<User[]>('/users');

const G = {
  card: 'rgba(255,255,255,0.04)',
  border: 'rgba(255,255,255,0.08)',
};

const roleConfig: Record<User['role'], { label: string; color: string; bg: string; border: string; Icon: typeof Shield }> = {
  ADMIN:    { label: 'Admin',    color: '#fca5a5', bg: 'rgba(239,68,68,0.12)',    border: 'rgba(239,68,68,0.25)',    Icon: Shield },
  MANAGER:  { label: 'Manager',  color: '#fde68a', bg: 'rgba(245,158,11,0.12)',   border: 'rgba(245,158,11,0.25)',   Icon: UserCheck },
  EMPLEADO: { label: 'Empleado', color: '#93c5fd', bg: 'rgba(59,130,246,0.12)',   border: 'rgba(59,130,246,0.25)',   Icon: Users },
};

export default function UsersPage() {
  const { data: users = [], isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: () => getUsers().then(r => Array.isArray(r.data) ? r.data : [])
  });

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ color: '#fff', fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Usuarios</h1>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>{users.length} usuarios registrados</p>
      </div>

      {isLoading ? <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Cargando...</div> : (
        <div style={{ background: G.card, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: `1px solid ${G.border}`, borderRadius: 20, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${G.border}` }}>
                {['Usuario', 'Email', 'Rol', 'Estado', 'Miembro desde'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'rgba(255,255,255,0.3)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => {
                const cfg = roleConfig[u.role];
                const Icon = cfg.Icon;
                return (
                  <tr key={u.id} style={{ borderBottom: `1px solid ${G.border}` }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                          background: 'rgba(167,139,250,0.15)',
                          border: '1px solid rgba(167,139,250,0.25)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <span style={{ color: '#a78bfa', fontSize: 14, fontWeight: 800 }}>{u.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <span style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>{u.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>{u.email}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>
                        <Icon size={11} /> {cfg.label}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{
                        background: u.active ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.05)',
                        color: u.active ? '#86efac' : 'rgba(255,255,255,0.3)',
                        border: `1px solid ${u.active ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.08)'}`,
                        borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700,
                      }}>
                        {u.active ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
                      {new Date(u.createdAt).toLocaleDateString('es-CO')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {users.length === 0 && (
            <div style={{ padding: 40, textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>No hay usuarios registrados</div>
          )}
        </div>
      )}
    </div>
  );
}