import { useEffect, useState, type FormEvent } from 'react';
import { useAuthStore } from '../../store/authStore';
import { barberApi } from '../../api/barber.api';
import { Scissors } from 'lucide-react';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const DAY_SHORT: Record<string, string> = {
  monday: 'Du', tuesday: 'Se', wednesday: 'Cho', thursday: 'Pa',
  friday: 'Ju', saturday: 'Sha', sunday: 'Ya',
};

const defaultSchedule = () =>
  Object.fromEntries(DAYS.map((d) => [d, { isWorking: d !== 'sunday', start: '09:00', end: '18:00' }]));

export function BarbersPage() {
  const { admin } = useAuthStore();
  const salonId = admin?.salonId || '';
  const [barbers, setBarbers] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '', phone: '', specialization: '',
    breakTime: { start: '13:00', end: '14:00' },
    schedule: defaultSchedule(),
  });
  const [error, setError] = useState('');

  const load = () => { barberApi.list(salonId).then((r) => setBarbers(r.data)); };
  useEffect(() => { if (salonId) load(); }, [salonId]);

  const resetForm = () => {
    setForm({ name: '', phone: '', specialization: '', breakTime: { start: '13:00', end: '14:00' }, schedule: defaultSchedule() });
    setEditId(null); setShowForm(false); setError('');
  };

  const handleEdit = (b: any) => {
    setForm({ name: b.name, phone: b.phone || '', specialization: b.specialization || '', breakTime: b.breakTime || { start: '13:00', end: '14:00' }, schedule: b.schedule || defaultSchedule() });
    setEditId(b._id); setShowForm(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); setError('');
    try {
      if (editId) { await barberApi.update(salonId, editId, form); }
      else { await barberApi.create(salonId, form); }
      resetForm(); load();
    } catch (err: any) { setError(err.response?.data?.error || 'Xatolik'); }
  };

  const updateScheduleDay = (day: string, field: string, value: any) => {
    setForm({ ...form, schedule: { ...form.schedule, [day]: { ...form.schedule[day], [field]: value } } });
  };

  const inputClass = 'w-full px-2.5 py-2 bg-surface border border-surface-lighter rounded-lg text-sm text-accent placeholder-dim outline-none focus:ring-2 focus:ring-primary';
  const timeClass = 'px-1.5 py-1.5 bg-surface border border-surface-lighter rounded-md text-xs text-accent outline-none focus:ring-1 focus:ring-primary';

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-lg sm:text-2xl font-bold text-accent">Sartaroshlar</h1>
        <button
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
          className="bg-primary text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-primary-600"
        >
          {showForm ? 'Bekor qilish' : '+ Yangi'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-surface rounded-xl border border-surface-lighter p-3 sm:p-4 mb-3 space-y-3">
          {error && <div className="p-2 bg-red-50 border border-red-200 text-red-600 dark:bg-red-900/30 dark:border-red-700/50 dark:text-red-400 rounded-lg text-xs">{error}</div>}

          {/* Asosiy ma'lumotlar */}
          <div className="space-y-2 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-2.5">
            <input className={inputClass} placeholder="Ism" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className={inputClass} placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input className={inputClass} placeholder="Mutaxassislik" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
          </div>

          {/* Tushlik */}
          <div>
            <p className="text-[11px] font-medium text-label mb-1">Tushlik vaqti</p>
            <div className="flex gap-2 items-center">
              <input type="time" className={timeClass} value={form.breakTime.start} onChange={(e) => setForm({ ...form, breakTime: { ...form.breakTime, start: e.target.value } })} />
              <span className="text-dim text-xs">—</span>
              <input type="time" className={timeClass} value={form.breakTime.end} onChange={(e) => setForm({ ...form, breakTime: { ...form.breakTime, end: e.target.value } })} />
            </div>
          </div>

          {/* Ish jadvali */}
          <div>
            <p className="text-[11px] font-medium text-label mb-1.5">Ish jadvali</p>

            {/* Mobil: kompakt grid */}
            <div className="space-y-1">
              {DAYS.map((day) => {
                const working = form.schedule[day]?.isWorking ?? false;
                return (
                  <div key={day} className="flex items-center gap-1.5 min-h-[32px]">
                    <button
                      type="button"
                      onClick={() => updateScheduleDay(day, 'isWorking', !working)}
                      className={`w-9 h-7 rounded-md text-[10px] font-semibold shrink-0 border transition-colors ${
                        working
                          ? 'bg-primary/10 text-primary border-primary/30'
                          : 'bg-surface-lighter text-dim border-surface-lighter'
                      }`}
                    >
                      {DAY_SHORT[day]}
                    </button>
                    {working ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="time"
                          className="w-[72px] sm:w-[80px] px-1 py-1 bg-surface border border-surface-lighter rounded text-[11px] text-accent outline-none focus:ring-1 focus:ring-primary"
                          value={form.schedule[day]?.start || '09:00'}
                          onChange={(e) => updateScheduleDay(day, 'start', e.target.value)}
                        />
                        <span className="text-dim text-[10px]">–</span>
                        <input
                          type="time"
                          className="w-[72px] sm:w-[80px] px-1 py-1 bg-surface border border-surface-lighter rounded text-[11px] text-accent outline-none focus:ring-1 focus:ring-primary"
                          value={form.schedule[day]?.end || '18:00'}
                          onChange={(e) => updateScheduleDay(day, 'end', e.target.value)}
                        />
                      </div>
                    ) : (
                      <span className="text-[10px] text-dim">Dam olish</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <button type="submit" className="w-full sm:w-auto bg-primary text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-primary-600">
            {editId ? 'Saqlash' : 'Yaratish'}
          </button>
        </form>
      )}

      {/* Barber cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2.5">
        {barbers.map((b) => (
          <div key={b._id} className="bg-surface rounded-xl border border-surface-lighter p-3">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Scissors size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-sm text-accent truncate">{b.name}</h3>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium shrink-0 ${b.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                    {b.isActive ? 'Faol' : 'Nofaol'}
                  </span>
                </div>
                {(b.phone || b.specialization) && (
                  <p className="text-[11px] text-muted truncate">
                    {[b.phone, b.specialization].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>
            </div>

            {/* Jadval mini view */}
            {b.schedule && (
              <div className="flex gap-0.5 mb-2">
                {DAYS.map((day) => {
                  const working = b.schedule[day]?.isWorking;
                  return (
                    <div
                      key={day}
                      className={`flex-1 text-center py-0.5 rounded text-[8px] font-medium ${
                        working
                          ? 'bg-primary/10 text-primary'
                          : 'bg-surface-lighter text-dim'
                      }`}
                      title={working ? `${b.schedule[day]?.start}–${b.schedule[day]?.end}` : 'Dam olish'}
                    >
                      {DAY_SHORT[day]}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex gap-3 pt-2 border-t border-surface-lighter">
              <button onClick={() => handleEdit(b)} className="text-xs text-primary hover:text-highlight font-medium">Tahrirlash</button>
              <button onClick={() => { barberApi.toggleStatus(salonId, b._id).then(load); }} className="text-xs text-dim hover:text-accent">
                {b.isActive ? "O'chirish" : 'Yoqish'}
              </button>
            </div>
          </div>
        ))}
        {barbers.length === 0 && (
          <div className="col-span-full text-center py-8">
            <Scissors size={24} className="mx-auto text-dim mb-1.5" />
            <p className="text-xs text-dim">Hali sartarosh yo'q</p>
          </div>
        )}
      </div>
    </div>
  );
}
