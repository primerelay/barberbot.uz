import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { salonApi } from '../../api/salon.api';
import { adminApi } from '../../api/admin.api';
import { barberApi } from '../../api/barber.api';
import { serviceApi } from '../../api/service.api';
import { PasswordInput } from '../../components/shared/PasswordInput';

export function SalonCreatePage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [salonId, setSalonId] = useState('');

  // Step 1: Salon info
  const [salon, setSalon] = useState({ name: '', slug: '', botDisplayName: '', phone: '', address: '', district: '', city: '' });
  // Step 2: Admin
  const [adminData, setAdminData] = useState({ name: '', email: '', phone: '', password: '' });
  // Step 3: Barber
  const [barber, setBarber] = useState({ name: '', phone: '' });
  // Step 4: Services
  const [services] = useState([
    { name: 'Soch olish', nameRu: 'Стрижка', price: 30000, durationMinutes: 30, category: 'haircut' as const },
    { name: 'Soqol olish', nameRu: 'Бритьё', price: 20000, durationMinutes: 20, category: 'beard' as const },
    { name: 'Soch + Soqol', nameRu: 'Стрижка + Бритьё', price: 45000, durationMinutes: 45, category: 'combo' as const },
  ]);
  const [selectedServices, setSelectedServices] = useState<boolean[]>([true, true, true]);

  const handleSlugGenerate = () => {
    const slug = salon.name.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
    setSalon({ ...salon, slug, botDisplayName: salon.botDisplayName || `${salon.name} Bot` });
  };

  const handleStep1 = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await salonApi.create(salon);
      setSalonId(res.data._id);
      setStep(2);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Xatolik');
    } finally { setLoading(false); }
  };

  const handleStep2 = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await adminApi.create({ ...adminData, salonId, role: 'salonadmin' });
      setStep(3);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Xatolik');
    } finally { setLoading(false); }
  };

  const handleStep3 = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await barberApi.create(salonId, barber);
      setStep(4);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Xatolik');
    } finally { setLoading(false); }
  };

  const handleStep4 = async () => {
    setError('');
    setLoading(true);
    try {
      for (let i = 0; i < services.length; i++) {
        if (selectedServices[i]) {
          await serviceApi.create(salonId, services[i]);
        }
      }
      navigate('/admin/salons');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Xatolik');
    } finally { setLoading(false); }
  };

  const inputClass = 'w-full px-4 py-2.5 bg-surface border border-surface-lighter rounded-lg text-accent placeholder-dim focus:ring-2 focus:ring-primary focus:border-primary outline-none';

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-accent mb-2">Yangi salon yaratish</h1>
      <div className="flex gap-2 mb-6">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className={`h-1.5 flex-1 rounded-full ${s <= step ? 'bg-primary' : 'bg-surface-lighter'}`} />
        ))}
      </div>

      {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 dark:bg-red-900/30 dark:border-red-700/50 dark:text-red-400 rounded-lg text-sm">{error}</div>}

      {step === 1 && (
        <form onSubmit={handleStep1} className="bg-surface rounded-xl border border-surface-lighter p-6 space-y-4">
          <h2 className="text-lg font-semibold text-accent">1. Salon ma'lumotlari</h2>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Salon nomi *</label>
            <input className={inputClass} value={salon.name} onChange={(e) => setSalon({ ...salon, name: e.target.value })} onBlur={handleSlugGenerate} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Slug (deep link uchun) *</label>
            <input className={inputClass} value={salon.slug} onChange={(e) => setSalon({ ...salon, slug: e.target.value })} required />
            <p className="text-xs text-dim mt-1">t.me/barberbotuz?start={salon.slug || '...'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Bot display nomi *</label>
            <input className={inputClass} value={salon.botDisplayName} onChange={(e) => setSalon({ ...salon, botDisplayName: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Telefon *</label>
            <input className={inputClass} value={salon.phone} onChange={(e) => setSalon({ ...salon, phone: e.target.value })} placeholder="+998901234567" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-label mb-1">Shahar</label>
              <input className={inputClass} value={salon.city} onChange={(e) => setSalon({ ...salon, city: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-label mb-1">Tuman</label>
              <input className={inputClass} value={salon.district} onChange={(e) => setSalon({ ...salon, district: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Manzil</label>
            <input className={inputClass} value={salon.address} onChange={(e) => setSalon({ ...salon, address: e.target.value })} />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-primary text-white py-2.5 rounded-lg font-medium hover:bg-primary-600 disabled:opacity-50">
            {loading ? 'Yaratilmoqda...' : 'Keyingisi →'}
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleStep2} className="bg-surface rounded-xl border border-surface-lighter p-6 space-y-4">
          <h2 className="text-lg font-semibold text-accent">2. Salon admin</h2>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Ismi *</label>
            <input className={inputClass} value={adminData.name} onChange={(e) => setAdminData({ ...adminData, name: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Email *</label>
            <input className={inputClass} type="email" value={adminData.email} onChange={(e) => setAdminData({ ...adminData, email: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Telefon *</label>
            <input className={inputClass} value={adminData.phone} onChange={(e) => setAdminData({ ...adminData, phone: e.target.value })} placeholder="+998901234567" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Parol *</label>
            <PasswordInput
              value={adminData.password}
              onChange={(e) => setAdminData({ ...adminData, password: e.target.value })}
              minLength={6}
              required
            />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-primary text-white py-2.5 rounded-lg font-medium hover:bg-primary-600 disabled:opacity-50">
            {loading ? 'Yaratilmoqda...' : 'Keyingisi →'}
          </button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleStep3} className="bg-surface rounded-xl border border-surface-lighter p-6 space-y-4">
          <h2 className="text-lg font-semibold text-accent">3. Birinchi sartarosh</h2>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Ismi *</label>
            <input className={inputClass} value={barber.name} onChange={(e) => setBarber({ ...barber, name: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-label mb-1">Telefon *</label>
            <input className={inputClass} value={barber.phone} onChange={(e) => setBarber({ ...barber, phone: e.target.value })} placeholder="+998901234567" required />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-primary text-white py-2.5 rounded-lg font-medium hover:bg-primary-600 disabled:opacity-50">
            {loading ? 'Yaratilmoqda...' : 'Keyingisi →'}
          </button>
        </form>
      )}

      {step === 4 && (
        <div className="bg-surface rounded-xl border border-surface-lighter p-6 space-y-4">
          <h2 className="text-lg font-semibold text-accent">4. Xizmatlar</h2>
          <div className="space-y-3">
            {services.map((s, i) => (
              <label key={i} className="flex items-center gap-3 p-3 border border-surface-lighter rounded-lg hover:bg-surface-light cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedServices[i]}
                  onChange={() => {
                    const copy = [...selectedServices];
                    copy[i] = !copy[i];
                    setSelectedServices(copy);
                  }}
                  className="w-4 h-4 accent-primary"
                />
                <div className="flex-1">
                  <p className="font-medium text-accent">{s.name}</p>
                  <p className="text-sm text-dim">{s.durationMinutes} daqiqa</p>
                </div>
                <p className="font-semibold text-primary">{s.price.toLocaleString()} so'm</p>
              </label>
            ))}
          </div>
          <button onClick={handleStep4} disabled={loading} className="w-full bg-primary text-white py-2.5 rounded-lg font-medium hover:bg-primary-600 disabled:opacity-50">
            {loading ? 'Yaratilmoqda...' : 'Yakunlash'}
          </button>
        </div>
      )}
    </div>
  );
}
