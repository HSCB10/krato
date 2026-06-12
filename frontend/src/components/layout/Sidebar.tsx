import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, Package, Tag, ArrowLeftRight, Users, LogOut, AlertTriangle } from 'lucide-react';

const NAV = [
  { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard'   },
  { to: '/products',    icon: Package,          label: 'Productos'   },
  { to: '/categories',  icon: Tag,              label: 'Categorías'  },
  { to: '/movements',   icon: ArrowLeftRight,   label: 'Movimientos' },
  { to: '/low-stock',   icon: AlertTriangle,    label: 'Stock Bajo'  },
  { to: '/users',       icon: Users,            label: 'Usuarios'    },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <aside style={{ width: 240, background: '#0C0C0C', borderRight: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', height: '100vh', position: 'fixed', fontFamily: 'system-ui' }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 900, letterSpacing: -1, margin: 0 }}>
          Krato<span style={{ color: '#FF3030' }}>.</span>
        </h1>
        <p style={{ color: '#444', fontSize: 11, marginTop: 4, letterSpacing: 1 }}>INVENTARIO</p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px', borderRadius: 12, textDecoration: 'none',
            color: isActive ? '#fff' : '#555', fontWeight: isActive ? 700 : 500,
            fontSize: 14, background: isActive ? '#1A1A1A' : 'transparent',
            transition: 'all 0.15s',
          })}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ padding: '10px 12px', marginBottom: 4 }}>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{user?.name}</div>
          <div style={{ color: '#444', fontSize: 11, marginTop: 2, letterSpacing: 0.5 }}>{user?.role}</div>
        </div>
        <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '10px 12px', background: 'none', border: 'none', color: '#FF3030', fontSize: 14, fontWeight: 600, cursor: 'pointer', borderRadius: 10 }}>
          <LogOut size={16} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
