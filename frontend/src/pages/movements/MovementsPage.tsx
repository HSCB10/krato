import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMovements, createMovement } from '../../api/movements';
import type { MovementRequest } from '../../api/movements';
import { getProducts } from '../../api/products';
import type { Movement } from '../../types';
import { Plus, X, ArrowDownCircle, ArrowUpCircle, RefreshCw } from 'lucide-react';

const G = {
  card: 'rgba(255,255,255,0.04)',
  border: 'rgba(255,255,255,0.08)',
  input: 'rgba(255,255,255,0.07)',
  modal: 'rgba(15,12,41,0.85)',
};

const typeConfig = {
  ENTRADA: { label: 'Entrada', color: '#86efac', bg: 'rgba(34,197,94,0.12)',   border: 'rgba(34,197,94,0.25)',   Icon: ArrowDownCircle },
  SALIDA:  { label: 'Salida',  color: '#fca5a5', bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.25)',   Icon: ArrowUpCircle   },
  AJUSTE:  { label: 'Ajuste',  color: '#93c5fd', bg: 'rgba(59,130,246,0.12)',  border: 'rgba(59,130,246,0.25)',  Icon: RefreshCw       },
};

const emptyForm: MovementRequest = { productId: 0, type: 'ENTRADA', quantity: 1, reason: '' };

export default function MovementsPage() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<MovementRequest>(emptyForm);

  const { data: movements = [], isLoading } = useQuery({
    queryKey: ['movements'],
    queryFn: () => getMovements().then(r => Array.isArray(r.data) ? r.data : [])
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => getProducts().then(r => Array.isArray(r.data) ? r.data : [])
  });

  const create = useMutation({
    mutationFn: createMovement,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['movements'] });
      qc.invalidateQueries({ queryKey: ['products'] });
      qc.invalidateQueries({ queryKey: ['stats'] });
      setModal(false);
      setForm(emptyForm);
    }
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Movimientos</h1>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>{movements.length} movimientos registrados</p>
        </div>
        <button onClick={() => setModal(true)} style={{
          background: 'rgba(167,139,250,0.2)', border: '1px solid rgba(167,139,250,0.35)',
          backdropFilter: 'blur(10px)', color: '#fff', borderRadius: 12,
          padding: '10px 20px', fontWeight: 700, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <Plus size={16} /> Registrar movimiento
        </button>
      </div>

      {isLoading ? <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Cargando...</div> : (
        <div style={{ background: G.card, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: `1px solid ${G.border}`, borderRadius: 20, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${G.border}` }}>
                {['Tipo', 'Producto', 'Cantidad', 'Stock antes', 'Stock después', 'Usuario', 'Razón', 'Fecha'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'rgba(255,255,255,0.3)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {movements.map(m => {
                const cfg = typeConfig[m.type];
                const Icon = cfg.Icon;
                return (
                  <tr key={m.id} style={{ borderBottom: `1px solid ${G.border}` }}>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: cfg.bg, border: `1px solid ${cfg.border}`, borderRadius: 20, padding: '3px 10px', color: cfg.color, fontSize: 12, fontWeight: 700 }}>
                        <Icon size={12} /> {cfg.label}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#fff', fontSize: 14, fontWeight: 600 }}>{m.product?.name ?? '—'}</td>
                    <td style={{ padding: '14px 16px', color: cfg.color, fontSize: 14, fontWeight: 800 }}>{m.type === 'SALIDA' ? '-' : '+'}{m.quantity}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.35)', fontSize: 14 }}>{m.stockBefore}</td>
                    <td style={{ padding: '14px 16px', color: '#fff', fontSize: 14 }}>{m.stockAfter}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>{m.user?.name ?? '—'}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.35)', fontSize: 13, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.reason}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.25)', fontSize: 12 }}>{new Date(m.createdAt).toLocaleString('es-CO')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {movements.length === 0 && (
            <div style={{ padding: 40, textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>No hay movimientos registrados</div>
          )}
        </div>
      )}

      {modal && (
        <div onClick={() => setModal(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: G.modal, backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)',
            border: '1px solid rgba(167,139,250,0.2)', borderRadius: 24, padding: 32, width: 440,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 900 }}>Registrar movimiento</h2>
              <button onClick={() => setModal(false)} style={{ background: 'rgba(255,255,255,0.07)', border: `1px solid ${G.border}`, borderRadius: 8, padding: '6px 8px', cursor: 'pointer', color: 'rgba(255,255,255,0.5)' }}><X size={16} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2, display: 'block', marginBottom: 6 }}>PRODUCTO</label>
                <select value={form.productId} onChange={e => setForm(f => ({ ...f, productId: Number(e.target.value) }))}
                  style={{ width: '100%', background: G.input, border: `1px solid ${G.border}`, borderRadius: 10, padding: '10px 12px', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}>
                  <option value={0}>Seleccionar producto</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name} (stock: {p.stock})</option>)}
                </select>
              </div>
              <div>
                <label style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2, display: 'block', marginBottom: 6 }}>TIPO</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['ENTRADA', 'SALIDA', 'AJUSTE'] as Movement['type'][]).map(t => {
                    const cfg = typeConfig[t];
                    const active = form.type === t;
                    return (
                      <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))} style={{
                        flex: 1, padding: '10px 0', borderRadius: 10,
                        border: `1px solid ${active ? cfg.border : G.border}`,
                        background: active ? cfg.bg : 'transparent',
                        color: active ? cfg.color : 'rgba(255,255,255,0.4)',
                        fontWeight: 700, fontSize: 13, cursor: 'pointer',
                      }}>
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2, display: 'block', marginBottom: 6 }}>CANTIDAD</label>
                <input type="number" min={1} value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: Number(e.target.value) }))}
                  style={{ width: '100%', background: G.input, border: `1px solid ${G.border}`, borderRadius: 10, padding: '10px 12px', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2, display: 'block', marginBottom: 6 }}>RAZÓN</label>
                <textarea value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} rows={3} placeholder="Motivo del movimiento..."
                  style={{ width: '100%', background: G.input, border: `1px solid ${G.border}`, borderRadius: 10, padding: '10px 12px', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box', resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button onClick={() => setModal(false)} style={{
                flex: 1, background: 'rgba(255,255,255,0.05)', border: `1px solid ${G.border}`,
                borderRadius: 12, padding: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: 700, cursor: 'pointer',
              }}>Cancelar</button>
              <button onClick={() => create.mutate(form)} disabled={!form.productId || !form.reason} style={{
                flex: 1,
                background: !form.productId || !form.reason ? 'rgba(255,255,255,0.05)' : 'rgba(167,139,250,0.3)',
                border: `1px solid ${!form.productId || !form.reason ? G.border : 'rgba(167,139,250,0.4)'}`,
                borderRadius: 12, padding: '12px',
                color: !form.productId || !form.reason ? 'rgba(255,255,255,0.3)' : '#fff',
                fontWeight: 800, cursor: !form.productId || !form.reason ? 'not-allowed' : 'pointer',
              }}>Registrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}