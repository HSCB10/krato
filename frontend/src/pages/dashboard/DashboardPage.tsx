import { useQuery } from '@tanstack/react-query';
import { getStats } from '../../api/dashboard';
import { Package, Tag, Users, AlertTriangle, ArrowDownCircle, ArrowUpCircle, Activity } from 'lucide-react';

const C = { bg: '#0C0C0C', surface: '#141414', white: '#fff', muted: '#444', border: 'rgba(255,255,255,0.05)', red: '#FF3030' };

function StatCard({ icon: Icon, label, value, color = C.white }: any) {
  return (
    <div style={{ background: C.surface, borderRadius: 20, padding: 24, borderWidth: 1, borderStyle: 'solid', borderColor: C.border, display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ width: 48, height: 48, background: '#1A1A1A', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={22} color={color} />
      </div>
      <div>
        <div style={{ color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1.5, marginBottom: 4 }}>{label}</div>
        <div style={{ color, fontSize: 28, fontWeight: 900, letterSpacing: -1 }}>{value ?? '—'}</div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data, isLoading } = useQuery({ queryKey: ['stats'], queryFn: () => getStats().then(r => r.data) });
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ color: C.white, fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: C.muted, fontSize: 14 }}>Resumen general del inventario</p>
      </div>
      {isLoading ? (
        <div style={{ color: C.muted, fontSize: 14 }}>Cargando...</div>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 32 }}>
            <StatCard icon={Package}         label="PRODUCTOS"   value={data?.totalProducts}    />
            <StatCard icon={Tag}             label="CATEGORÍAS"  value={data?.totalCategories}  />
            <StatCard icon={Users}           label="USUARIOS"    value={data?.totalUsers}       />
            <StatCard icon={AlertTriangle}   label="STOCK BAJO"  value={data?.lowStockProducts} color={C.red} />
            <StatCard icon={Activity}        label="MOVIMIENTOS" value={data?.totalMovements}   />
            <StatCard icon={ArrowDownCircle} label="ENTRADAS"    value={data?.totalEntradas}    color="#22CC66" />
            <StatCard icon={ArrowUpCircle}   label="SALIDAS"     value={data?.totalSalidas}     color={C.red} />
          </div>
          {(data?.lowStockProducts ?? 0) > 0 && (
            <div style={{ background: 'rgba(255,48,48,0.08)', border: '1px solid rgba(255,48,48,0.2)', borderRadius: 16, padding: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
              <AlertTriangle size={20} color={C.red} />
              <div>
                <div style={{ color: C.white, fontWeight: 800, fontSize: 14 }}>Alerta de stock bajo</div>
                <div style={{ color: C.muted, fontSize: 13, marginTop: 2 }}>{data?.lowStockProducts} producto(s) por debajo del stock mínimo.</div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}