import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { salonApi } from '../../api/salon.api';
import { barberApi } from '../../api/barber.api';
import { serviceApi } from '../../api/service.api';
import { analyticsApi } from '../../api/analytics.api';
import { StatCard } from '../../components/shared/StatCard';
import { Users, CalendarDays, CheckCircle, UserX } from 'lucide-react';

export function SalonDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [salon, setSalon] = useState<any>(null);
  const [barbers, setBarbers] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    salonApi.getById(id).then((r) => setSalon(r.data));
    barberApi.list(id).then((r) => setBarbers(r.data));
    serviceApi.list(id).then((r) => setServices(r.data));
    analyticsApi.overview(id).then((r) => setStats(r.data)).catch(() => {});
  }, [id]);

  if (!salon) return <div className="text-dim">Yuklanmoqda...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-accent mb-1">{salon.name}</h1>
      <p className="text-dim mb-6">t.me/barberbotuz?start={salon.slug}</p>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Mijozlar" value={stats.totalClients} icon={<Users size={22} />} />
          <StatCard label="Bandlar" value={stats.totalBookings} icon={<CalendarDays size={22} />} />
          <StatCard label="Tasdiqlangan" value={stats.confirmedBookings} icon={<CheckCircle size={22} />} color="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" />
          <StatCard label="Kelmagan" value={stats.noShowCount} icon={<UserX size={22} />} color="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-xl border border-surface-lighter p-6">
          <h2 className="text-lg font-semibold text-accent mb-4">Ma'lumotlar</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-dim">Telefon</dt><dd className="text-accent">{salon.phone}</dd></div>
            <div className="flex justify-between"><dt className="text-dim">Manzil</dt><dd className="text-accent">{salon.address || '—'}</dd></div>
            <div className="flex justify-between"><dt className="text-dim">Shahar</dt><dd className="text-accent">{salon.city || '—'}</dd></div>
            <div className="flex justify-between"><dt className="text-dim">Tuman</dt><dd className="text-accent">{salon.district || '—'}</dd></div>
            <div className="flex justify-between"><dt className="text-dim">Bot nomi</dt><dd className="text-accent">{salon.botDisplayName}</dd></div>
            <div className="flex justify-between"><dt className="text-dim">Bot link</dt><dd className="text-accent text-xs break-all">t.me/barberbotuz?start={salon.slug}</dd></div>
            <div className="flex justify-between">
              <dt className="text-dim">Holati</dt>
              <dd className={salon.isActive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>{salon.isActive ? 'Faol' : 'Nofaol'}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-6">
          <div className="bg-surface rounded-xl border border-surface-lighter p-6">
            <h2 className="text-lg font-semibold text-accent mb-3">Sartaroshlar ({barbers.length})</h2>
            {barbers.map((b) => (
              <div key={b._id} className="flex justify-between items-center py-2 border-b border-surface-lighter last:border-0">
                <span className="text-accent">{b.name}</span>
                <span className={`text-xs ${b.isActive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>{b.isActive ? 'Faol' : 'Nofaol'}</span>
              </div>
            ))}
            {barbers.length === 0 && <p className="text-dim text-sm">Hali sartarosh yo'q</p>}
          </div>

          <div className="bg-surface rounded-xl border border-surface-lighter p-6">
            <h2 className="text-lg font-semibold text-accent mb-3">Xizmatlar ({services.length})</h2>
            {services.map((s) => (
              <div key={s._id} className="flex justify-between items-center py-2 border-b border-surface-lighter last:border-0">
                <span className="text-accent">{s.name}</span>
                <span className="font-medium text-primary">{s.price.toLocaleString()} so'm</span>
              </div>
            ))}
            {services.length === 0 && <p className="text-dim text-sm">Hali xizmatlar yo'q</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
