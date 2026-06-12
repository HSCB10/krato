import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../api/products';
import { getCategories } from '../../api/categories';
import type { Product } from '../../types';
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react';

const C = { bg: '#0C0C0C', surface: '#141414', white: '#fff', muted: '#666', border: 'rgba(255,255,255,0.07)', red: '#FF3030', green: '#22CC66', yellow: '#FFD600' };

const badge = (stock: number, minStock: number) => {
  if (stock === 0) return { label: 'Sin stock', color: C.red };
  if (stock <= minStock) return { label: 'Stock bajo', color: C.yellow };
  return { label: 'OK', color: C.green };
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
          <h1 style={{ color: C.white, fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Productos</h1>
          <p style={{ color: C.muted, fontSize: 14 }}>{products.length} productos registrados</p>
        </div>
        <button onClick={openCreate} style={{ background: C.white, color: '#000', border: 'none', borderRadius: 12, padding: '10px 20px', fontWeight: 800, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Plus size={16} /> Nuevo producto
        </button>
      </div>

      <div style={{ position: 'relative', marginBottom: 20 }}>
        <Search size={16} color={C.muted} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre o SKU..."
          style={{ width: '100%', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: '11px 14px 11px 40px', color: C.white, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
      </div>

      {isLoading ? <div style={{ color: C.muted, fontSize: 14 }}>Cargando...</div> : (
        <div style={{ background: C.surface, borderRadius: 16, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                {['SKU', 'Nombre', 'Categoría', 'Precio', 'Stock', 'Estado', ''].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1.2 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const b = badge(p.stock, p.minStock);
                return (
                  <tr key={p.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 13, fontFamily: 'monospace' }}>{p.sku}</td>
                    <td style={{ padding: '14px 16px', color: C.white, fontSize: 14, fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: '14px 16px', color: C.muted, fontSize: 13 }}>{p.category?.name ?? '—'}</td>
                    <td style={{ padding: '14px 16px', color: C.white, fontSize: 14 }}>${p.price.toLocaleString()}</td>
                    <td style={{ padding: '14px 16px', color: C.white, fontSize: 14 }}>{p.stock}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: `${b.color}18`, color: b.color, borderRadius: 8, padding: '4px 10px', fontSize: 11, fontWeight: 700 }}>{b.label}</span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => openEdit(p)} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: C.white }}><Pencil size={14} /></button>
                        <button onClick={() => remove.mutate(p.id)} style={{ background: `${C.red}18`, border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: C.red }}><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: 40, textAlign: 'center', color: C.muted, fontSize: 14 }}>No se encontraron productos</div>
          )}
        </div>
      )}

      {modal.open && (
        <div
          onClick={closeModal}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ background: '#181818', borderRadius: 20, padding: 32, width: 480, border: `1px solid ${C.border}`, maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: C.white, fontSize: 20, fontWeight: 900 }}>{modal.product ? 'Editar producto' : 'Nuevo producto'}</h2>
              <button onClick={closeModal} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.muted }}><X size={20} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[['Nombre', 'name', 'text'], ['SKU (opcional)', 'sku', 'text'], ['Precio', 'price', 'number'], ['Stock', 'stock', 'number'], ['Stock mínimo', 'minStock', 'number']].map(([label, key, type]) => (
                <div key={key} style={{ gridColumn: key === 'name' ? 'span 2' : 'span 1' }}>
                  <label style={{ color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1, display: 'block', marginBottom: 6 }}>{label.toUpperCase()}</label>
                  <input type={type} value={(form as Record<string, unknown>)[key] as string}
                    placeholder={key === 'sku' ? 'Se genera automático' : ''}
                    onChange={e => setForm(f => ({ ...f, [key]: type === 'number' ? Number(e.target.value) : e.target.value }))}
                    style={{ width: '100%', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: '10px 12px', color: C.white, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
                </div>
              ))}
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1, display: 'block', marginBottom: 6 }}>CATEGORÍA</label>
                <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: Number(e.target.value) }))}
                  style={{ width: '100%', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: '10px 12px', color: C.white, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}>
                  <option value={0}>Seleccionar categoría</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ color: C.muted, fontSize: 11, fontWeight: 700, letterSpacing: 1, display: 'block', marginBottom: 6 }}>DESCRIPCIÓN</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3}
                  style={{ width: '100%', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: '10px 12px', color: C.white, fontSize: 14, outline: 'none', boxSizing: 'border-box', resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button onClick={closeModal} disabled={isPending}
                style={{ flex: 1, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: '12px', color: C.white, fontWeight: 700, cursor: 'pointer' }}>
                Cancelar
              </button>
              <button onClick={handleSubmit} disabled={isPending || !form.name.trim()}
                style={{
                  flex: 1,
                  background: isPending || !form.name.trim() ? '#555' : C.white,
                  border: 'none', borderRadius: 12, padding: '12px',
                  color: isPending || !form.name.trim() ? '#999' : '#000',
                  fontWeight: 800,
                  cursor: isPending || !form.name.trim() ? 'not-allowed' : 'pointer'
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