import { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import api from '../../api/client';
import { Search, Users } from 'lucide-react';

export function ClientsPage() {
  const { admin } = useAuthStore();
  const salonId = admin?.salonId || '';
  const [clients, setClients] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!salonId) return;
    api.get(`/salons/${salonId}/clients`).then((r) => setClients(r.data.data)).catch(() => {});
  }, [salonId]);

  const filtered = clients.filter(
    (c) => c.name?.toLowerCase().includes(search.toLowerCase()) || c.phone?.includes(search)
  );

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-3">
        <h1 className="text-lg sm:text-2xl font-bold text-accent shrink-0">Mijozlar</h1>
        <div className="relative max-w-[180px] sm:max-w-[220px]">
          <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-dim" />
          <input
            className="w-full pl-7 pr-2 py-1.5 bg-surface border border-surface-lighter rounded-lg text-[11px] text-accent placeholder-dim outline-none focus:ring-1 focus:ring-primary"
            placeholder="Qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-surface rounded-xl border border-surface-lighter overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface-light border-b border-surface-lighter">
            <tr>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Ism</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Telefon</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Telegram</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Tashriflar</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Sana</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-lighter">
            {filtered.map((c) => (
              <tr key={c._id} className="hover:bg-surface-light">
                <td className="px-3 py-2.5 text-xs font-medium text-accent">{c.name}</td>
                <td className="px-3 py-2.5 text-[11px] text-muted">{c.phone || '—'}</td>
                <td className="px-3 py-2.5 text-[11px] text-muted">{c.telegramUsername ? `@${c.telegramUsername}` : '—'}</td>
                <td className="px-3 py-2.5 text-xs font-medium text-accent">{c.visitCount || 0}</td>
                <td className="px-3 py-2.5 text-[11px] text-muted">{c.createdAt ? new Date(c.createdAt).toLocaleDateString('uz-UZ') : '—'}</td>
              </tr>
            ))}
            {filtered.length === 0 && (<tr><td colSpan={5} className="px-3 py-8 text-center text-dim text-xs">Mijozlar topilmadi</td></tr>)}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-1.5">
        {filtered.map((c) => (
          <div key={c._id} className="bg-surface rounded-lg border border-surface-lighter p-2.5">
            <div className="flex items-center justify-between mb-0.5">
              <p className="text-xs font-medium text-accent truncate">{c.name}</p>
              <span className="text-[10px] text-primary font-semibold shrink-0">{c.visitCount || 0} tashrif</span>
            </div>
            <div className="flex flex-wrap gap-x-2.5 text-[10px] text-muted">
              {c.phone && <span>{c.phone}</span>}
              {c.telegramUsername && <span>@{c.telegramUsername}</span>}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8">
            <Users size={24} className="mx-auto text-dim mb-1.5" />
            <p className="text-xs text-dim">Mijozlar topilmadi</p>
          </div>
        )}
      </div>
    </div>
  );
}
