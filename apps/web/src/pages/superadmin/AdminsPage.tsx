import { useEffect, useState, type FormEvent } from 'react';
import { adminApi } from '../../api/admin.api';
import { PasswordInput } from '../../components/shared/PasswordInput';
import { CheckCircle, XCircle } from 'lucide-react';

export function AdminsPage() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', salonId: '', role: 'salonadmin' });
  const [error, setError] = useState('');

  const load = () => { adminApi.list().then((r) => setAdmins(r.data)); };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await adminApi.create(form);
      setShowForm(false);
      setForm({ name: '', email: '', phone: '', password: '', salonId: '', role: 'salonadmin' });
      load();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Xatolik');
    }
  };

  const inputClass = 'px-4 py-2.5 bg-surface border border-surface-lighter rounded-lg text-accent placeholder-dim outline-none focus:ring-2 focus:ring-primary focus:border-primary';

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-accent">Adminlar</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-600">
          {showForm ? 'Bekor qilish' : '+ Yangi admin'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-surface rounded-xl border border-surface-lighter p-6 mb-6 space-y-4">
          {error && <div className="p-3 bg-red-50 border border-red-200 text-red-600 dark:bg-red-900/30 dark:border-red-700/50 dark:text-red-400 rounded-lg text-sm">{error}</div>}
          <div className="grid grid-cols-2 gap-4">
            <input className={inputClass} placeholder="Ism" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className={inputClass} placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input className={inputClass} placeholder="Telefon (+998...)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <PasswordInput
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Parol"
              minLength={6}
              required
            />
            <input className={inputClass} placeholder="Salon ID" value={form.salonId} onChange={(e) => setForm({ ...form, salonId: e.target.value })} required />
          </div>
          <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-600">Yaratish</button>
        </form>
      )}

      <div className="bg-surface rounded-xl border border-surface-lighter overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface-light border-b border-surface-lighter">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Ism</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Email</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Rol</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Holat</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-lighter">
            {admins.map((a) => (
              <tr key={a._id} className="hover:bg-surface-light">
                <td className="px-6 py-4 font-medium text-accent">{a.name}</td>
                <td className="px-6 py-4 text-sm text-muted">{a.email}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${a.role === 'superadmin' ? 'bg-purple-100 text-purple-800 border border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-700/50' : 'bg-blue-100 text-blue-800 border border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-700/50'}`}>
                    {a.role === 'superadmin' ? 'Super Admin' : 'Salon Admin'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {a.isActive ? <CheckCircle size={18} className="text-green-600 dark:text-green-400" /> : <XCircle size={18} className="text-red-600 dark:text-red-400" />}
                </td>
                <td className="px-6 py-4">
                  {a.role !== 'superadmin' && (
                    <button onClick={() => { adminApi.toggleStatus(a._id).then(load); }} className="text-sm text-dim hover:text-accent">
                      {a.isActive ? 'O\'chirish' : 'Yoqish'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
