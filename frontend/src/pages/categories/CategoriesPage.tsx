import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../api/categories';
import type { Category } from '../../types';
import { Plus, Pencil, Trash2, X, Tag } from 'lucide-react';

const G = {
  card: 'rgba(255,255,255,0.05)',
  border: 'rgba(255,255,255,0.1)',
  input: 'rgba(255,255,255,0.07)',
  modal: 'rgba(15,12,41,0.85)',
};

const emptyForm = { name: '', description: '' };

export default function CategoriesPage() {
  const qc = useQueryClient();
  const [modal, setModal] = useState<{ open: boolean; category?: Category }>({ open: false });
  const [form, setForm] = useState(emptyForm);

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => getCategories().then(r => Array.isArray(r.data) ? r.data : [])
  });

  const create = useMutation({
    mutationFn: createCategory,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); qc.invalidateQueries({ queryKey: ['stats'] }); closeModal(); },
    onError: (err) => console.error('Error al crear categoría:', err)
  });

  const update = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Category> }) => updateCategory(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); closeModal(); },
    onError: (err) => console.error('Error al actualizar categoría:', err)
  });

  const remove = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); qc.invalidateQueries({ queryKey: ['stats'] }); },
    onError: (err) => console.error('Error al eliminar categoría:', err)
  });

  const openCreate = () => { setForm(emptyForm); setModal({ open: true }); };
  const openEdit = (c: Category) => { setForm({ name: c.name, description: c.description }); setModal({ open: true, category: c }); };
  const closeModal = () => setModal({ open: false });

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    if (modal.category) update.mutate({ id: modal.category.id, data: form });
    else create.mutate({ name: form.name, description: form.description });
  };

  const isPending = create.isPending || update.isPending;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ color: '#fff', fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4 }}>Categorías</h1>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>{categories.length} categorías registradas</p>
        </div>
        <button onClick={openCreate} style={{
          background: 'rgba(167,139,250,0.2)', border: '1px solid rgba(167,139,250,0.35)',
          backdropFilter: 'blur(10px)', color: '#fff', borderRadius: 12,
          padding: '10px 20px', fontWeight: 700, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <Plus size={16} /> Nueva categoría
        </button>
      </div>

      {isLoading ? (
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Cargando...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {categories.map(cat => (
            <div key={cat.id} style={{
              background: G.card, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
              border: `1px solid ${G.border}`, borderRadius: 20, padding: 24,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{
                  width: 44, height: 44, background: 'rgba(167,139,250,0.15)',
                  border: '1px solid rgba(167,139,250,0.25)',
                  borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Tag size={18} color="#a78bfa" />
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => openEdit(cat)} style={{
                    background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: 'rgba(255,255,255,0.7)',
                  }}><Pencil size={14} /></button>
                  <button onClick={() => remove.mutate(cat.id)} style={{
                    background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                    borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#fca5a5',
                  }}><Trash2 size={14} /></button>
                </div>
              </div>
              <div style={{ color: '#fff', fontSize: 16, fontWeight: 800, marginBottom: 6 }}>{cat.name}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, lineHeight: 1.6 }}>{cat.description || 'Sin descripción'}</div>
              <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11, marginTop: 16, fontWeight: 600 }}>
                {new Date(cat.createdAt).toLocaleDateString('es-CO')}
              </div>
            </div>
          ))}
          {categories.length === 0 && (
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14, gridColumn: '1/-1', padding: 40, textAlign: 'center' }}>
              No hay categorías. Crea la primera.
            </div>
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
            border: '1px solid rgba(167,139,250,0.2)', borderRadius: 24, padding: 32, width: 420,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 900 }}>
                {modal.category ? 'Editar categoría' : 'Nueva categoría'}
              </h2>
              <button onClick={closeModal} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '6px 8px', cursor: 'pointer', color: 'rgba(255,255,255,0.5)' }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 700, letterSpacing: 1.2, display: 'block', marginBottom: 6 }}>NOMBRE</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  style={{ width: '100%', background: G.input, border: `1px solid ${G.border}`, borderRadius: 10, padding: '10px 12px', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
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
                {isPending ? 'Guardando...' : modal.category ? 'Guardar cambios' : 'Crear categoría'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}