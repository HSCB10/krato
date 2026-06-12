import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, Package, Tag, ArrowLeftRight, Users, LogOut, AlertTriangle } from 'lucide-react';

const NAV = [
  { to: '/dashboard',  icon: LayoutDashboard, label: 'Dashboard'   },
  { to: '/products',   icon: Package,         label: 'Productos'   },
  { to: '/categories', icon: Tag,             label: 'Categorías'  },
  { to: '/movements',  icon: ArrowLeftRight,  label: 'Movimientos' },
  { to: '/low-stock',  icon: AlertTriangle,   label: 'Stock Bajo'  },
  { to: '/users',      icon: Users,           label: 'Usuarios'    },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() { logout(); navigate('/login'); }

  return (
    <aside style={{
      width: 240,
      background: 'rgba(0,0,0,0.25)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      display: 'flex', flexDirection: 'column',
      height: '100vh', position: 'fixed',
      fontFamily: 'system-ui', zIndex: 10,
    }}>
      <div style={{ padding: '28px 24px 20px' }}>
        <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 900, letterSpacing: -1, margin: 0 }}>
          Krato<span style={{ color: '#a78bfa' }}>.</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11, marginTop: 4, letterSpacing: 2, margin: '4px 0 0' }}>INVENTARIO</p>
      </div>

      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to}>
            {({ isActive }) => (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 12,
                color: isActive ? '#fff' : 'rgba(255,255,255,0.35)',
                fontWeight: isActive ? 700 : 500, fontSize: 14,
                background: isActive ? 'rgba(167,139,250,0.18)' : 'transparent',
                border: isActive ? '1px solid rgba(167,139,250,0.2)' : '1px solid transparent',
                transition: 'all 0.15s', cursor: 'pointer',
              }}>
                <Icon size={18} color={isActive ? '#a78bfa' : 'rgba(255,255,255,0.35)'} />
                {label}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '16px 12px' }}>
        <div style={{
          padding: '10px 12px', marginBottom: 8,
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 12,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(167,139,250,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#a78bfa', fontSize: 13, fontWeight: 800,
          }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 13 }}>{user?.name}</div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: 0.5 }}>{user?.role}</div>
          </div>
        </div>
        <button onClick={handleLogout} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          width: '100%', padding: '10px 12px',
          background: 'rgba(255,80,80,0.08)',
          border: 'none',
          borderRadius: 12, color: '#ff6b6b',
          fontSize: 13, fontWeight: 600, cursor: 'pointer',
        }}>
          <LogOut size={16} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}