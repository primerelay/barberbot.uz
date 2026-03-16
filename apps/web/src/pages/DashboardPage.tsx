import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { analyticsApi } from '../api/analytics.api';
import { bookingApi } from '../api/booking.api';
import { StatCard } from '../components/shared/StatCard';
import {
  Users, CalendarDays, CheckCircle, XCircle, UserX, RefreshCw,
  Clock, ArrowRight, Scissors, Sparkles, Bot, Store,
} from 'lucide-react';

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  pending_screenshot: { label: 'Screenshot', cls: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  pending_review: { label: 'Tekshirish', cls: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
  confirmed: { label: 'Tasdiqlangan', cls: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  completed: { label: 'Bajarilgan', cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  cancelled: { label: 'Bekor', cls: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  no_show: { label: 'Kelmagan', cls: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' },
  rejected: { label: 'Rad', cls: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  expired: { label: 'O\'tgan', cls: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400' },
};

export function DashboardPage() {
  const { admin } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [busiestHours, setBusiestHours] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!admin?.salonId) { setLoading(false); return; }
    Promise.all([
      analyticsApi.overview(admin.salonId).then((r) => setStats(r.data)).catch(() => {}),
      analyticsApi.busiestHours(admin.salonId).then((r) => setBusiestHours(r.data || [])).catch(() => {}),
      bookingApi.list(admin.salonId, { limit: '5', sort: '-createdAt' }).then((r) => setRecentBookings(r.data || [])).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, [admin?.salonId]);

  if (!admin?.salonId) {
    return (
      <div>
        <div className="mb-4">
          <h1 className="text-lg sm:text-2xl font-bold text-accent">Xush kelibsiz, {admin?.name}!</h1>
          <p className="text-xs text-muted mt-0.5">Platform boshqaruv paneli</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Link to="/private/admin/salons" className="bg-surface rounded-xl border border-surface-lighter p-3 sm:p-4 hover:border-primary/50 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Store size={18} /></div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-accent group-hover:text-primary">Salonlar</h3>
                <p className="text-[11px] text-muted">Boshqarish, yangi qo'shish</p>
              </div>
              <ArrowRight size={14} className="text-dim group-hover:text-primary shrink-0" />
            </div>
          </Link>
          <Link to="/private/admin/admins" className="bg-surface rounded-xl border border-surface-lighter p-3 sm:p-4 hover:border-primary/50 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center shrink-0"><Users size={18} /></div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-accent group-hover:text-primary">Adminlar</h3>
                <p className="text-[11px] text-muted">Salon adminlarini boshqarish</p>
              </div>
              <ArrowRight size={14} className="text-dim group-hover:text-primary shrink-0" />
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="flex justify-center py-16"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }

  const maxHourCount = busiestHours.length > 0 ? Math.max(...busiestHours.map((h) => h.count)) : 1;

  return (
    <div>
      <div className="mb-3 sm:mb-4">
        <h1 className="text-lg sm:text-2xl font-bold text-accent">Xush kelibsiz, {admin?.name}!</h1>
        <p className="text-[11px] sm:text-xs text-muted mt-0.5">Salon statistikasi</p>
      </div>

      {/* Stats — 2 ustun mobilga, 3 tabletga, 6 desktopga */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 mb-3 sm:mb-5">
        <StatCard label="Mijozlar" value={stats?.totalClients || 0} icon={<Users size={14} />} />
        <StatCard label="Bandlar" value={stats?.totalBookings || 0} icon={<CalendarDays size={14} />} />
        <StatCard label="Tasdiqlangan" value={stats?.confirmedBookings || 0} icon={<CheckCircle size={14} />} color="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" />
        <StatCard label="Bekor" value={stats?.cancelledBookings || 0} icon={<XCircle size={14} />} color="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" />
        <StatCard label="Kelmagan" value={stats?.noShowCount || 0} icon={<UserX size={14} />} color="bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" />
        <StatCard label="Qaytgan" value={stats?.returningClients || 0} icon={<RefreshCw size={14} />} color="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5 sm:gap-3">
        {/* Recent Bookings */}
        <div className="lg:col-span-2 bg-surface rounded-xl border border-surface-lighter">
          <div className="flex items-center justify-between px-3 py-2 border-b border-surface-lighter">
            <h2 className="text-xs sm:text-sm font-semibold text-accent flex items-center gap-1.5">
              <CalendarDays size={14} className="text-primary" />So'nggi bandlar
            </h2>
            <Link to="/private/admin/bookings" className="text-[11px] text-primary hover:text-highlight font-medium flex items-center gap-0.5">
              Barchasi <ArrowRight size={11} />
            </Link>
          </div>
          {recentBookings.length === 0 ? (
            <div className="py-8 text-center">
              <CalendarDays size={24} className="mx-auto text-dim mb-1.5" />
              <p className="text-xs text-muted">Hali bandlar yo'q</p>
            </div>
          ) : (
            <div className="divide-y divide-surface-lighter">
              {recentBookings.map((b) => {
                const s = STATUS_MAP[b.status] || { label: b.status, cls: 'bg-gray-100 text-gray-600' };
                return (
                  <div key={b._id} className="px-3 py-2 flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Scissors size={12} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] sm:text-xs font-medium text-accent truncate">{b.date} &middot; {b.startTime}–{b.endTime}</p>
                      <p className="text-[10px] text-dim">{b.price?.toLocaleString()} so'm</p>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium whitespace-nowrap shrink-0 ${s.cls}`}>{s.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Busiest Hours */}
        <div className="bg-surface rounded-xl border border-surface-lighter">
          <div className="px-3 py-2 border-b border-surface-lighter">
            <h2 className="text-xs sm:text-sm font-semibold text-accent flex items-center gap-1.5">
              <Clock size={14} className="text-primary" />Band soatlar
            </h2>
          </div>
          {busiestHours.length === 0 ? (
            <div className="py-8 text-center">
              <Clock size={24} className="mx-auto text-dim mb-1.5" />
              <p className="text-xs text-muted">Ma'lumot yetarli emas</p>
            </div>
          ) : (
            <div className="p-2.5 sm:p-3 space-y-1.5">
              {busiestHours.slice(0, 8).map((h) => (
                <div key={h.hour} className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-muted w-9 shrink-0">{h.hour}:00</span>
                  <div className="flex-1 bg-surface-lighter rounded-full h-4 overflow-hidden">
                    <div
                      className="h-full bg-primary/20 rounded-full flex items-center justify-end pr-1"
                      style={{ width: `${Math.max((h.count / maxHourCount) * 100, 18)}%` }}
                    >
                      <span className="text-[9px] font-semibold text-primary">{h.count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 mt-3 sm:mt-4">
        {[
          { to: '/private/admin/bookings', label: 'Bandlar', icon: CalendarDays, color: 'text-primary' },
          { to: '/private/admin/barbers', label: 'Sartaroshlar', icon: Scissors, color: 'text-blue-500' },
          { to: '/private/admin/services', label: 'Xizmatlar', icon: Sparkles, color: 'text-amber-500' },
          { to: '/private/admin/bot', label: 'Bot', icon: Bot, color: 'text-violet-500' },
        ].map((item) => (
          <Link key={item.to} to={item.to} className="bg-surface rounded-lg sm:rounded-xl border border-surface-lighter p-2 sm:p-3 hover:border-primary/50 transition-colors text-center group">
            <item.icon size={16} className={`mx-auto ${item.color} mb-0.5`} />
            <p className="text-[9px] sm:text-xs font-medium text-accent group-hover:text-primary truncate">{item.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
