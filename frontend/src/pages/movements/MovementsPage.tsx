import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMovements, createMovement } from '../../api/movements';
import { getProducts } from '../../api/products';
import type { Movement } from '../../types';
import { Plus, X, ArrowDownCircle, ArrowUpCircle, RefreshCw } from 'lucide-react';

const C = { bg: '#0C0C0C', surface: '#141414', white: '#fff', muted: '#666', border: 'rgba(255,255,255,0.07)', red: '#FF3030', green: '#22CC66', blue: '#3B82F6' };

const typeConfig = {
  ENTRADA:  { label: 'Entrada',  color: C.green, Icon: ArrowDownCircle },
  SALIDA:   { label: 'Salida',   color: C.red,   Icon: ArrowUpCircle },
  AJUSTE:   { label: 'Ajuste',   color: C.blue,  Icon: RefreshCw },
};

const emptyForm = { productId: 0, type: 'ENTRADA' as Movement['type'], quantity: 1, reason: '' };

export default function MovementsPage() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const { data: movements = [], isLoading } = useQuery({ queryKey: ['movements'], queryFn: () => getMovements().then(r => r.data) });
  const { data: products = [] } = useQuery({ queryKey: ['products'], queryFn: () => getProducts().then(r => r.data) });

  const create = useMutation({
    mutationFn: createMovement,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['movements'] }); qc.invalidateQueries({ queryKey: ['products'] }); qc.invalidateQueries({ queryKey: ['stats'] }); setModal(false); setForm(emptyForm); }
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: C.white, fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Movimientos</h1>
          <p style={{ color: C.muted, fontSize: 14 }}>{movements.length} movimientos registrados</p>
        </div>
        <button onClick={() => setModal(true)} style={{ background: C.white, color: '#000', border: 'none', borderRadius: 12, padding: '10px 20px', fontWeight: 800, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Plus size={16} /> Registrar movimiento
        </button>
      </div>

      {isLoading ? <div style={{ color: C.muted, fontSize: 14 }}>Cargando...</div> : (
        <div style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                {['Tipo', 'Producto', 'Cantidad', 'Stock antes', 'Stock después', 'Usuario', 'Razón', 'Fecha'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1.2 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {movements.map(m => {
                const cfg = typeConfig[m.type];
                const Icon = cfg.Icon;
                return (
                  <tr key={m.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: cfg.color, fontSize: 13, fontWeight: 700 }}>
                        <Icon size={14} /> {cfg.label}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: C.white, fontSize: 14, fontWeight: 600 }}>{m.product?.name ?? '—'}</td>
                    <td style={{ padding: '14px 16px', color: cfg.color, fontSize: 14, fontWeight: 800 }}>{m.type === 'SALIDA' ? '-' : '+'}{m.quantity}</td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 14 }}>{m.stockBefore}</td>
                    <td style={{ padding: '14px 16px', color: C.white, fontSize: 14 }}>{m.stockAfter}</td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 13 }}>{m.user?.name ?? '—'}</td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 13, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.reason}</td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 12 }}>{new Date(m.createdAt).toLocaleString('es-CO')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {movements.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: C.muted, fontSize: 14 }}>No hay movimientos registrados</div>}
        </div>
      )}

      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: '#181818', borderRadius: 20, padding: 32, width: 440, border: `1px solid ${C.border}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: C.white, fontSize: 20, fontWeight: 900 }}>Registrar movimiento</h2>
              <button onClick={() => setModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.muted }}><X size={20} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1, display: 'block', marginBottom: 6 }}>PRODUCTO</label>
                <select value={form.productId} onChange={e => setForm(f => ({ ...f, productId: Number(e.target.value) }))}
                  style={{ width: '100%', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: '10px 12px', color: C.white, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}>
                  <option value={0}>Seleccionar producto</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name} (stock: {p.stock})</option>)}
                </select>
              </div>
              <div>
                <label style={{ color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1, display: 'block', marginBottom: 6 }}>TIPO</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['ENTRADA', 'SALIDA', 'AJUSTE'] as Movement['type'][]).map(t => {
                    const cfg = typeConfig[t];
                    const active = form.type === t;
                    return (
                      <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))}
                        style={{ flex: 1, padding: '10px 0', borderRadius: 10, border: `1px solid ${active ? cfg.color : C.border}`, background: active ? `${cfg.color}18` : C.surface, color: active ? cfg.color : C.muted, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label style={{ color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1, display: 'block', marginBottom: 6 }}>CANTIDAD</label>
                <input type="number" min={1} value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: Number(e.target.value) }))}
                  style={{ width: '100%', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: '10px 12px', color: C.white, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1, display: 'block', marginBottom: 6 }}>RAZÓN</label>
                <textarea value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} rows={3} placeholder="Motivo del movimiento..."
                  style={{ width: '100%', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: '10px 12px', color: C.white, fontSize: 14, outline: 'none', boxSizing: 'border-box', resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button onClick={() => setModal(false)} style={{ flex: 1, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: '12px', color: C.white, fontWeight: 700, cursor: 'pointer' }}>Cancelar</button>
              <button onClick={() => create.mutate(form)} disabled={!form.productId || !form.reason}
                style={{ flex: 1, background: C.white, border: 'none', borderRadius: 12, padding: '12px', color: '#000', fontWeight: 800, cursor: 'pointer', opacity: (!form.productId || !form.reason) ? 0.4 : 1 }}>
                Registrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}