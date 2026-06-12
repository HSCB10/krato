import { useQuery } from '@tanstack/react-query';
import { getLowStock } from '../../api/products';
import { AlertTriangle } from 'lucide-react';

const G = {
  card: 'rgba(255,255,255,0.04)',
  border: 'rgba(255,255,255,0.08)',
};

export default function LowStockPage() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['low-stock'],
    queryFn: () => getLowStock().then(r => Array.isArray(r.data) ? r.data : [])
  });

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ color: '#fff', fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Stock Bajo</h1>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>{products.length} productos por debajo del mínimo</p>
      </div>

      {products.length > 0 && (
        <div style={{
          background: 'rgba(239,68,68,0.08)',
          backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(239,68,68,0.2)', borderRadius: 16,
          padding: 20, display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24,
        }}>
          <AlertTriangle size={20} color="#fca5a5" />
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>Atención: estos productos requieren reposición urgente</div>
        </div>
      )}

      {isLoading ? <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Cargando...</div> : (
        <div style={{ background: G.card, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: `1px solid ${G.border}`, borderRadius: 20, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${G.border}` }}>
                {['SKU', 'Nombre', 'Categoría', 'Stock actual', 'Stock mínimo', 'Déficit', 'Estado'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'rgba(255,255,255,0.3)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map(p => {
                const deficit = p.minStock - p.stock;
                const isEmpty = p.stock === 0;
                const color = isEmpty ? '#fca5a5' : '#fde68a';
                const bg = isEmpty ? 'rgba(239,68,68,0.12)' : 'rgba(245,158,11,0.12)';
                const border = isEmpty ? 'rgba(239,68,68,0.2)' : 'rgba(245,158,11,0.2)';
                return (
                  <tr key={p.id} style={{ borderBottom: `1px solid ${G.border}` }}>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.35)', fontSize: 13, fontFamily: 'monospace' }}>{p.sku}</td>
                    <td style={{ padding: '14px 16px', color: '#fff', fontSize: 14, fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>{p.category?.name ?? '—'}</td>
                    <td style={{ padding: '14px 16px', color, fontSize: 14, fontWeight: 800 }}>{p.stock}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.45)', fontSize: 14 }}>{p.minStock}</td>
                    <td style={{ padding: '14px 16px', color, fontSize: 14, fontWeight: 700 }}>-{deficit}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: bg, color, border: `1px solid ${border}`, borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>
                        {isEmpty ? 'Sin stock' : 'Stock bajo'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {products.length === 0 && (
            <div style={{ padding: 60, textAlign: 'center' }}>
              <div style={{ color: '#86efac', fontSize: 32, marginBottom: 12 }}>✓</div>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: 16, marginBottom: 6 }}>Todo en orden</div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Ningún producto está por debajo del stock mínimo</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}