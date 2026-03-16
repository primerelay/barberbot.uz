import { useEffect, useState, type FormEvent } from 'react';
import { useAuthStore } from '../../store/authStore';
import { serviceApi } from '../../api/service.api';
import { Sparkles } from 'lucide-react';

export function ServicesPage() {
  const { admin } = useAuthStore();
  const salonId = admin?.salonId || '';
  const [services, setServices] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', price: '', duration: '30', category: 'haircut', description: '' });
  const [error, setError] = useState('');

  const load = () => { serviceApi.list(salonId).then((r) => setServices(r.data)); };
  useEffect(() => { if (salonId) load(); }, [salonId]);

  const resetForm = () => { setForm({ name: '', price: '', duration: '30', category: 'haircut', description: '' }); setEditId(null); setShowForm(false); setError(''); };

  const handleEdit = (s: any) => {
    setForm({ name: s.name, price: String(s.price), duration: String(s.duration), category: s.category || 'haircut', description: s.description || '' });
    setEditId(s._id); setShowForm(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); setError('');
    try {
      const data = { ...form, price: Number(form.price), duration: Number(form.duration) };
      if (editId) { await serviceApi.update(salonId, editId, data); }
      else { await serviceApi.create(salonId, data); }
      resetForm(); load();
    } catch (err: any) { setError(err.response?.data?.error || 'Xatolik'); }
  };

  const categories: Record<string, string> = {
    haircut: 'Soch turmagi', beard: 'Soqol', shaving: 'Qirqish',
    coloring: 'Bo\'yash', styling: 'Styling', other: 'Boshqa',
  };

  const inputClass = 'w-full px-2.5 py-2 bg-surface border border-surface-lighter rounded-lg text-sm text-accent placeholder-dim outline-none focus:ring-2 focus:ring-primary';

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-lg sm:text-2xl font-bold text-accent">Xizmatlar</h1>
        <button
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
          className="bg-primary text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-primary-600"
        >
          {showForm ? 'Bekor qilish' : '+ Yangi'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-surface rounded-xl border border-surface-lighter p-3 sm:p-4 mb-3 space-y-2.5">
          {error && <div className="p-2 bg-red-50 border border-red-200 text-red-600 dark:bg-red-900/30 dark:border-red-700/50 dark:text-red-400 rounded-lg text-xs">{error}</div>}
          <div className="space-y-2 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-2.5">
            <input className={inputClass} placeholder="Xizmat nomi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <select className={inputClass} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {Object.entries(categories).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}
            </select>
            <input className={inputClass} placeholder="Narx (so'm)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            <input className={inputClass} placeholder="Davomiyligi (daq)" type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} required />
          </div>
          <textarea className={inputClass} placeholder="Tavsif (ixtiyoriy)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} />
          <button type="submit" className="w-full sm:w-auto bg-primary text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-primary-600">
            {editId ? 'Saqlash' : 'Yaratish'}
          </button>
        </form>
      )}

      {/* Desktop table */}
      <div className="hidden md:block bg-surface rounded-xl border border-surface-lighter overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface-light border-b border-surface-lighter">
            <tr>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Xizmat</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Kategoriya</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Narx</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Vaqt</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Holat</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-lighter">
            {services.map((s) => (
              <tr key={s._id} className="hover:bg-surface-light">
                <td className="px-3 py-2.5 text-xs font-medium text-accent">{s.name}</td>
                <td className="px-3 py-2.5 text-[11px] text-muted">{categories[s.category] || s.category}</td>
                <td className="px-3 py-2.5 text-xs font-medium text-primary">{s.price.toLocaleString()}</td>
                <td className="px-3 py-2.5 text-[11px] text-muted">{s.duration} daq</td>
                <td className="px-3 py-2.5">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${s.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>{s.isActive ? 'Faol' : 'Nofaol'}</span>
                </td>
                <td className="px-3 py-2.5 space-x-1.5">
                  <button onClick={() => handleEdit(s)} className="text-[11px] text-primary font-medium">Tahrirlash</button>
                  <button onClick={() => { serviceApi.toggleStatus(salonId, s._id).then(load); }} className="text-[11px] text-dim">{s.isActive ? "O'chirish" : 'Yoqish'}</button>
                </td>
              </tr>
            ))}
            {services.length === 0 && (<tr><td colSpan={6} className="px-3 py-8 text-center text-dim text-xs">Hali xizmatlar yo'q</td></tr>)}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-1.5">
        {services.map((s) => (
          <div key={s._id} className="bg-surface rounded-lg border border-surface-lighter p-2.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="text-xs font-medium text-accent truncate">{s.name}</p>
              <span className="text-xs font-bold text-primary whitespace-nowrap">{s.price.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted">{categories[s.category] || s.category} &middot; {s.duration} daq</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${s.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>{s.isActive ? 'Faol' : 'Nofaol'}</span>
            </div>
            <div className="flex gap-3 mt-1.5 pt-1.5 border-t border-surface-lighter">
              <button onClick={() => handleEdit(s)} className="text-[11px] text-primary font-medium">Tahrirlash</button>
              <button onClick={() => { serviceApi.toggleStatus(salonId, s._id).then(load); }} className="text-[11px] text-dim">{s.isActive ? "O'chirish" : 'Yoqish'}</button>
            </div>
          </div>
        ))}
        {services.length === 0 && (
          <div className="text-center py-8">
            <Sparkles size={24} className="mx-auto text-dim mb-1.5" />
            <p className="text-xs text-dim">Hali xizmatlar yo'q</p>
          </div>
        )}
      </div>
    </div>
  );
}
