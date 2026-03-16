import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { salonApi } from '../../api/salon.api';
import { StatusBadge } from '../../components/shared/StatusBadge';

export function SalonsPage() {
  const [salons, setSalons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    salonApi.list().then((res) => { setSalons(res.data); setLoading(false); });
  };

  useEffect(() => { load(); }, []);

  const toggleStatus = async (id: string) => {
    await salonApi.toggleStatus(id);
    load();
  };

  if (loading) return <div className="text-dim">Yuklanmoqda...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-accent">Salonlar</h1>
        <Link
          to="/private/admin/salons/create"
          className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-600"
        >
          + Yangi salon
        </Link>
      </div>

      <div className="bg-surface rounded-xl border border-surface-lighter overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface-light border-b border-surface-lighter">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Nomi</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Slug</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Telefon</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Holat</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-dim uppercase">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-lighter">
            {salons.map((salon) => (
              <tr key={salon._id} className="hover:bg-surface-light">
                <td className="px-6 py-4 font-medium text-accent">{salon.name}</td>
                <td className="px-6 py-4 text-sm text-muted">{salon.slug}</td>
                <td className="px-6 py-4 text-sm text-muted">{salon.phone}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={salon.isActive ? 'active' : 'suspended'} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Link
                      to={`/private/admin/salons/${salon._id}`}
                      className="text-primary hover:text-highlight text-sm font-medium"
                    >
                      Batafsil
                    </Link>
                    <button
                      onClick={() => toggleStatus(salon._id)}
                      className="text-sm text-dim hover:text-accent"
                    >
                      {salon.isActive ? 'O\'chirish' : 'Yoqish'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {salons.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-8 text-center text-dim">Hali salonlar yo'q</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
