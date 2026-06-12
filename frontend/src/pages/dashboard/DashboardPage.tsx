import { useQuery } from '@tanstack/react-query';
import { getStats } from '../../api/dashboard';
import { Package, Tag, Users, AlertTriangle, ArrowDownCircle, ArrowUpCircle, Activity } from 'lucide-react';
import type { DashboardStats } from '../../types';

const CARDS: { key: keyof DashboardStats; label: string; icon: React.ElementType; grad: string; border: string; color: string }[] = [
  { key: 'totalProducts',    label: 'PRODUCTOS',   icon: Package,         grad: 'linear-gradient(135deg, rgba(99,102,241,0.5), rgba(139,92,246,0.3))',  border: 'rgba(139,92,246,0.35)',  color: '#c4b5fd' },
  { key: 'totalCategories',  label: 'CATEGORÍAS',  icon: Tag,             grad: 'linear-gradient(135deg, rgba(59,130,246,0.5), rgba(37,99,235,0.3))',   border: 'rgba(59,130,246,0.35)',  color: '#93c5fd' },
  { key: 'totalUsers',       label: 'USUARIOS',    icon: Users,           grad: 'linear-gradient(135deg, rgba(20,184,166,0.5), rgba(13,148,136,0.3))',  border: 'rgba(20,184,166,0.35)',  color: '#5eead4' },
  { key: 'lowStockProducts', label: 'STOCK BAJO',  icon: AlertTriangle,   grad: 'linear-gradient(135deg, rgba(239,68,68,0.5), rgba(220,38,38,0.3))',    border: 'rgba(239,68,68,0.35)',   color: '#fca5a5' },
  { key: 'totalMovements',   label: 'MOVIMIENTOS', icon: Activity,        grad: 'linear-gradient(135deg, rgba(168,85,247,0.5), rgba(126,34,206,0.3))',  border: 'rgba(168,85,247,0.35)',  color: '#d8b4fe' },
  { key: 'totalEntradas',    label: 'ENTRADAS',    icon: ArrowDownCircle, grad: 'linear-gradient(135deg, rgba(34,197,94,0.5), rgba(22,163,74,0.3))',    border: 'rgba(34,197,94,0.35)',   color: '#86efac' },
  { key: 'totalSalidas',     label: 'SALIDAS',     icon: ArrowUpCircle,   grad: 'linear-gradient(135deg, rgba(249,115,22,0.5), rgba(234,88,12,0.3))',   border: 'rgba(249,115,22,0.35)',  color: '#fdba74' },
];

export default function DashboardPage() {
  const { data, isLoading } = useQuery({ queryKey: ['stats'], queryFn: () => getStats().then(r => r.data) });

  return (
    <div>
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ color: '#fff', fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Resumen general del inventario</p>
      </div>

      {isLoading ? (
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Cargando...</div>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 32 }}>
            {CARDS.map(({ key, label, icon: Icon, grad, border, color }) => (
              <div key={key} style={{
                background: grad,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: `1px solid ${border}`,
                borderRadius: 20, padding: 24,
                display: 'flex', alignItems: 'center', gap: 16,
              }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 14, flexShrink: 0,
                  background: 'rgba(255,255,255,0.1)',
                  border: `1px solid ${border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={22} color={color} />
                </div>
                <div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 700, letterSpacing: 1.5, marginBottom: 6 }}>{label}</div>
                  <div style={{ color, fontSize: 30, fontWeight: 900, letterSpacing: -1 }}>
                    {data?.[key] ?? '—'}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {(data?.lowStockProducts ?? 0) > 0 && (
            <div style={{
              background: 'rgba(239,68,68,0.1)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(239,68,68,0.25)',
              borderRadius: 16, padding: 20,
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <AlertTriangle size={20} color="#fca5a5" />
              <div>
                <div style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>Alerta de stock bajo</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 2 }}>
                  {data?.lowStockProducts} producto(s) por debajo del stock mínimo.
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}