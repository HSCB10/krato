import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../api/products';
import { getCategories } from '../../api/categories';
import type { Product } from '../../types';
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react';

const G = {
  card: 'rgba(255,255,255,0.04)',
  border: 'rgba(255,255,255,0.08)',
  input: 'rgba(255,255,255,0.07)',
  modal: 'rgba(15,12,41,0.85)',
};

const badge = (stock: number, minStock: number) => {
  if (stock === 0) return { label: 'Sin stock', color: '#fca5a5', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.2)' };
  if (stock <= minStock) return { label: 'Stock bajo', color: '#fde68a', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.2)' };
  return { label: 'OK', color: '#86efac', bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.2)' };
};

const emptyForm = { name: '', description: '', sku: '', price: 0, stock: 0, minStock: 0, categoryId: 0 };

export default function ProductsPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<{ open: boolean; product?: Product }>({ open: false });
  const [form, setForm] = useState<typeof emptyForm>(emptyForm);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => getProducts().then(r => Array.isArray(r.data) ? r.data : [])
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => getCategories().then(r => Array.isArray(r.data) ? r.data : [])
  });

  const create = useMutation({
    mutationFn: createProduct,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['products'] }); qc.invalidateQueries({ queryKey: ['stats'] }); closeModal(); },
    onError: (err) => console.error('Error al crear producto:', err)
  });

  const update = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) => updateProduct(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['products'] }); closeModal(); },
    onError: (err) => console.error('Error al actualizar producto:', err)
  });

  const remove = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['products'] }); qc.invalidateQueries({ queryKey: ['stats'] }); },
    onError: (err) => console.error('Error al eliminar producto:', err)
  });

  const openCreate = () => { setForm(emptyForm); setModal({ open: true }); };
  const openEdit = (p: Product) => {
    setForm({ name: p.name, description: p.description, sku: p.sku, price: p.price, stock: p.stock, minStock: p.minStock, categoryId: p.category?.id ?? 0 });
    setModal({ open: true, product: p });
  };
  const closeModal = () => setModal({ open: false });

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    const data: Record<string, unknown> = {
      ...form,
      sku: form.sku.trim() || `PROD-${String(products.length + 1).padStart(3, '0')}`,
    };
    if (modal.product) update.mutate({ id: modal.product.id, data });
    else create.mutate(data);
  };

  const isPending = create.isPending || update.isPending;
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Productos</h1>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>{products.length} productos registrados</p>
        </div>
        <button onClick={openCreate} style={{
          background: 'rgba(167,139,250,0.2)', border: '1px solid rgba(167,139,250,0.35)',
          backdropFilter: 'blur(10px)', color: '#fff', borderRadius: 12,
          padding: '10px 20px', fontWeight: 700, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <Plus size={16} /> Nuevo producto
        </button>
      </div>

      <div style={{ position: 'relative', marginBottom: 20 }}>
        <Search size={16} color="rgba(255,255,255,0.3)" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre o SKU..."
          style={{ width: '100%', background: G.input, border: `1px solid ${G.border}`, borderRadius: 12, padding: '11px 14px 11px 40px', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box', backdropFilter: 'blur(10px)' }} />
      </div>

      {isLoading ? <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Cargando...</div> : (
        <div style={{ background: G.card, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: `1px solid ${G.border}`, borderRadius: 20, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${G.border}` }}>
                {['SKU', 'Nombre', 'Categoría', 'Precio', 'Stock', 'Estado', ''].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'rgba(255,255,255,0.3)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const b = badge(p.stock, p.minStock);
                return (
                  <tr key={p.id} style={{ borderBottom: `1px solid ${G.border}` }}>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.35)', fontSize: 13, fontFamily: 'monospace' }}>{p.sku}</td>
                    <td style={{ padding: '14px 16px', color: '#fff', fontSize: 14, fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>{p.category?.name ?? '—'}</td>
                    <td style={{ padding: '14px 16px', color: '#fff', fontSize: 14 }}>${p.price.toLocaleString()}</td>
                    <td style={{ padding: '14px 16px', color: '#fff', fontSize: 14 }}>{p.stock}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: b.bg, color: b.color, border: `1px solid ${b.border}`, borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>{b.label}</span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => openEdit(p)} style={{ background: 'rgba(255,255,255,0.07)', border: `1px solid ${G.border}`, borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: 'rgba(255,255,255,0.7)' }}><Pencil size={14} /></button>
                        <button onClick={() => remove.mutate(p.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#fca5a5' }}><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: 40, textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>No se encontraron productos</div>
          )}
        </div>
      )}

      {modal.open && (
        <div onClick={closeModal} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: G.modal, backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)',
            border: '1px solid rgba(167,139,250,0.2)', borderRadius: 24, padding: 32, width: 480,
            maxHeight: '90vh', overflowY: 'auto',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 900 }}>{modal.product ? 'Editar producto' : 'Nuevo producto'}</h2>
              <button onClick={closeModal} style={{ background: 'rgba(255,255,255,0.07)', border: `1px solid ${G.border}`, borderRadius: 8, padding: '6px 8px', cursor: 'pointer', color: 'rgba(255,255,255,0.5)' }}><X size={16} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[['Nombre', 'name', 'text'], ['SKU (opcional)', 'sku', 'text'], ['Precio', 'price', 'number'], ['Stock', 'stock', 'number'], ['Stock mínimo', 'minStock', 'number']].map(([label, key, type]) => (
                <div key={key} style={{ gridColumn: key === 'name' ? 'span 2' : 'span 1' }}>
                  <label style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2, display: 'block', marginBottom: 6 }}>{label.toUpperCase()}</label>
                  <input type={type} value={(form as Record<string, unknown>)[key] as string}
                    placeholder={key === 'sku' ? 'Se genera automático' : ''}
                    onChange={e => setForm(f => ({ ...f, [key]: type === 'number' ? Number(e.target.value) : e.target.value }))}
                    style={{ width: '100%', background: G.input, border: `1px solid ${G.border}`, borderRadius: 10, padding: '10px 12px', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
                </div>
              ))}
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2, display: 'block', marginBottom: 6 }}>CATEGORÍA</label>
                <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: Number(e.target.value) }))}
                  style={{ width: '100%', background: G.input, border: `1px solid ${G.border}`, borderRadius: 10, padding: '10px 12px', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}>
                  <option value={0}>Seleccionar categoría</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2, display: 'block', marginBottom: 6 }}>DESCRIPCIÓN</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3}
                  style={{ width: '100%', background: G.input, border: `1px solid ${G.border}`, borderRadius: 10, padding: '10px 12px', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box', resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button onClick={closeModal} disabled={isPending} style={{
                flex: 1, background: 'rgba(255,255,255,0.05)', border: `1px solid ${G.border}`,
                borderRadius: 12, padding: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: 700, cursor: 'pointer',
              }}>Cancelar</button>
              <button onClick={handleSubmit} disabled={isPending || !form.name.trim()} style={{
                flex: 1,
                background: isPending || !form.name.trim() ? 'rgba(255,255,255,0.05)' : 'rgba(167,139,250,0.3)',
                border: `1px solid ${isPending || !form.name.trim() ? G.border : 'rgba(167,139,250,0.4)'}`,
                borderRadius: 12, padding: '12px',
                color: isPending || !form.name.trim() ? 'rgba(255,255,255,0.3)' : '#fff',
                fontWeight: 800, cursor: isPending || !form.name.trim() ? 'not-allowed' : 'pointer',
              }}>
                {isPending ? 'Guardando...' : modal.product ? 'Guardar cambios' : 'Crear producto'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}