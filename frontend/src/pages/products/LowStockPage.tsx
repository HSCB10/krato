import { useQuery } from '@tanstack/react-query';
import { getLowStock } from '../../api/products';
import { AlertTriangle } from 'lucide-react';

const C = { bg: '#0C0C0C', surface: '#141414', white: '#fff', muted: '#666', border: 'rgba(255,255,255,0.07)', red: '#FF3030', yellow: '#FFD600' };

export default function LowStockPage() {
  const { data: products = [], isLoading } = useQuery({ queryKey: ['low-stock'], queryFn: () => getLowStock().then(r => r.data) });

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ color: C.white, fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Stock Bajo</h1>
        <p style={{ color: C.muted, fontSize: 14 }}>{products.length} productos por debajo del mínimo</p>
      </div>

      {products.length > 0 && (
        <div style={{ background: 'rgba(255,48,48,0.08)', border: '1px solid rgba(255,48,48,0.2)', borderRadius: 16, padding: 20, display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
          <AlertTriangle size={20} color={C.red} />
          <div style={{ color: C.white, fontWeight: 700, fontSize: 14 }}>Atención: estos productos requieren reposición urgente</div>
        </div>
      )}

      {isLoading ? <div style={{ color: C.muted, fontSize: 14 }}>Cargando...</div> : (
        <div style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                {['SKU', 'Nombre', 'Categoría', 'Stock actual', 'Stock mínimo', 'Déficit', 'Estado'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1.2 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map(p => {
                const deficit = p.minStock - p.stock;
                const isEmpty = p.stock === 0;
                const color = isEmpty ? C.red : C.yellow;
                return (
                  <tr key={p.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 13, fontFamily: 'monospace' }}>{p.sku}</td>
                    <td style={{ padding: '14px 16px', color: C.white, fontSize: 14, fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 13 }}>{p.category?.name ?? '—'}</td>
                    <td style={{ padding: '14px 16px', color, fontSize: 14, fontWeight: 800 }}>{p.stock}</td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 14 }}>{p.minStock}</td>
                    <td style={{ padding: '14px 16px', color, fontSize: 14, fontWeight: 700 }}>-{deficit}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: `${color}18`, color, borderRadius: 8, padding: '4px 10px', fontSize: 11, fontWeight: 700 }}>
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
              <div style={{ color: '#22CC66', fontSize: 32, marginBottom: 12 }}>✓</div>
              <div style={{ color: C.white, fontWeight: 800, fontSize: 16, marginBottom: 6 }}>Todo en orden</div>
              <div style={{ color: C.muted, fontSize: 14 }}>Ningún producto está por debajo del stock mínimo</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}