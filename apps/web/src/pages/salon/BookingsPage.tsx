import { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { bookingApi } from '../../api/booking.api';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { CalendarDays, Eye } from 'lucide-react';

export function BookingsPage() {
  const { admin } = useAuthStore();
  const salonId = admin?.salonId || '';
  const [bookings, setBookings] = useState<any[]>([]);
  const [filter, setFilter] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [reviewAction, setReviewAction] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  const load = () => {
    const params: Record<string, string> = {};
    if (filter) params.status = filter;
    bookingApi.list(salonId, params).then((r) => setBookings(r.data));
  };

  useEffect(() => { if (salonId) load(); }, [salonId, filter]);

  const handleReview = async (id: string, action: string) => {
    await bookingApi.review(salonId, id, { action, rejectionReason: action === 'reject' ? rejectionReason : undefined });
    setSelectedBooking(null); setReviewAction(''); setRejectionReason(''); load();
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    await bookingApi.updateStatus(salonId, id, { status }); load();
  };

  const statuses = ['', 'pending_review', 'confirmed', 'completed', 'cancelled', 'no_show'];
  const filterLabels: Record<string, string> = {
    '': 'Barchasi', pending_review: 'Tekshirish', confirmed: 'Tasdiqlangan',
    completed: 'Yakunlangan', cancelled: 'Bekor', no_show: 'Kelmagan',
  };

  return (
    <div>
      <h1 className="text-lg sm:text-2xl font-bold text-accent mb-3">Bandlar</h1>

      {/* Filter chips — horizontal scroll mobilga */}
      <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border whitespace-nowrap transition-colors ${
              filter === s
                ? 'bg-primary text-white border-primary'
                : 'bg-surface text-muted border-surface-lighter active:bg-surface-light'
            }`}
          >
            {filterLabels[s]}
          </button>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block bg-surface rounded-xl border border-surface-lighter overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface-light border-b border-surface-lighter">
            <tr>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Mijoz</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Sartarosh</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Xizmat</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Sana/Vaqt</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Holat</th>
              <th className="text-left px-3 py-2 text-[11px] font-semibold text-dim uppercase">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-lighter">
            {bookings.map((b) => (
              <tr key={b._id} className="hover:bg-surface-light">
                <td className="px-3 py-2.5 text-xs font-medium text-accent">{b.clientId?.name || '—'}</td>
                <td className="px-3 py-2.5 text-xs text-muted">{b.barberId?.name || '—'}</td>
                <td className="px-3 py-2.5 text-xs text-muted">{b.serviceId?.name || '—'}</td>
                <td className="px-3 py-2.5 text-xs text-muted">{b.date} {b.startTime}</td>
                <td className="px-3 py-2.5"><StatusBadge status={b.status} /></td>
                <td className="px-3 py-2.5 space-x-1.5">
                  {b.status === 'pending_review' && (
                    <>
                      <button onClick={() => { setSelectedBooking(b); setReviewAction('approve'); }} className="text-[11px] text-green-600 dark:text-green-400 font-medium">Tasdiqlash</button>
                      <button onClick={() => { setSelectedBooking(b); setReviewAction('reject'); }} className="text-[11px] text-red-600 dark:text-red-400 font-medium">Rad</button>
                    </>
                  )}
                  {b.status === 'confirmed' && (
                    <>
                      <button onClick={() => handleStatusUpdate(b._id, 'completed')} className="text-[11px] text-green-600 dark:text-green-400 font-medium">Yakunlash</button>
                      <button onClick={() => handleStatusUpdate(b._id, 'no_show')} className="text-[11px] text-orange-600 dark:text-orange-400 font-medium">Kelmadi</button>
                    </>
                  )}
                  {b.screenshotUrl && (
                    <a href={b.screenshotUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary">Chek</a>
                  )}
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr><td colSpan={6} className="px-3 py-8 text-center text-dim text-xs">Bandlar topilmadi</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="lg:hidden space-y-1.5">
        {bookings.map((b) => (
          <div key={b._id} className="bg-surface rounded-lg border border-surface-lighter p-2.5">
            <div className="flex items-start justify-between gap-1.5 mb-1.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-accent truncate">{b.clientId?.name || '—'}</p>
                <p className="text-[10px] text-muted">{b.date} &middot; {b.startTime}–{b.endTime}</p>
              </div>
              <StatusBadge status={b.status} />
            </div>
            <div className="flex items-center justify-between text-[10px] text-muted">
              <span className="truncate">{b.barberId?.name || '—'} &middot; {b.serviceId?.name || '—'}</span>
              <span className="font-medium text-accent shrink-0 ml-1">{b.price?.toLocaleString()}</span>
            </div>
            {(b.status === 'pending_review' || b.status === 'confirmed' || b.screenshotUrl) && (
              <div className="flex gap-2.5 mt-1.5 pt-1.5 border-t border-surface-lighter">
                {b.status === 'pending_review' && (
                  <>
                    <button onClick={() => { setSelectedBooking(b); setReviewAction('approve'); }} className="text-[11px] text-green-600 dark:text-green-400 font-medium">Tasdiqlash</button>
                    <button onClick={() => { setSelectedBooking(b); setReviewAction('reject'); }} className="text-[11px] text-red-600 dark:text-red-400 font-medium">Rad etish</button>
                  </>
                )}
                {b.status === 'confirmed' && (
                  <>
                    <button onClick={() => handleStatusUpdate(b._id, 'completed')} className="text-[11px] text-green-600 dark:text-green-400 font-medium">Yakunlash</button>
                    <button onClick={() => handleStatusUpdate(b._id, 'no_show')} className="text-[11px] text-orange-600 dark:text-orange-400 font-medium">Kelmadi</button>
                  </>
                )}
                {b.screenshotUrl && (
                  <a href={b.screenshotUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary font-medium flex items-center gap-0.5"><Eye size={10} />Chek</a>
                )}
              </div>
            )}
          </div>
        ))}
        {bookings.length === 0 && (
          <div className="text-center py-8">
            <CalendarDays size={24} className="mx-auto text-dim mb-1.5" />
            <p className="text-xs text-dim">Bandlar topilmadi</p>
          </div>
        )}
      </div>

      {/* Review Modal — bottom sheet mobilga */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50">
          <div className="bg-surface rounded-t-2xl sm:rounded-xl border-t sm:border border-surface-lighter p-3.5 sm:p-5 w-full sm:max-w-sm max-h-[85vh] overflow-y-auto">
            <div className="w-10 h-1 bg-surface-lighter rounded-full mx-auto mb-3 sm:hidden" />
            <h3 className="text-sm font-semibold text-accent mb-2.5">
              {reviewAction === 'approve' ? 'Bandni tasdiqlash' : 'Bandni rad etish'}
            </h3>
            {selectedBooking.screenshotUrl && (
              <div className="mb-2.5">
                <p className="text-[11px] text-muted mb-1">To'lov cheki:</p>
                <img src={selectedBooking.screenshotUrl} alt="Payment" className="w-full rounded-lg border border-surface-lighter" />
              </div>
            )}
            {reviewAction === 'reject' && (
              <div className="mb-2.5">
                <label className="block text-[11px] font-medium text-label mb-1">Sabab</label>
                <textarea value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} className="w-full px-2.5 py-1.5 bg-surface-light border border-surface-lighter rounded-lg text-xs text-accent placeholder-dim outline-none focus:ring-1 focus:ring-primary" rows={2} placeholder="Sabab..." />
              </div>
            )}
            <div className="flex gap-2">
              <button onClick={() => handleReview(selectedBooking._id, reviewAction)} className={`flex-1 py-2 rounded-lg text-xs font-medium text-white ${reviewAction === 'approve' ? 'bg-green-600' : 'bg-red-600'}`}>
                {reviewAction === 'approve' ? 'Tasdiqlash' : 'Rad etish'}
              </button>
              <button onClick={() => { setSelectedBooking(null); setReviewAction(''); }} className="flex-1 py-2 rounded-lg text-xs font-medium border border-surface-lighter text-muted">
                Bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
