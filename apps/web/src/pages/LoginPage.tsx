import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { PasswordInput } from '../components/shared/PasswordInput';

export function LoginPage() {
  const [loginInput, setLoginInput] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(loginInput, password);
      navigate('/private/admin');
    } catch (err: any) {
      setError(err.message || 'Login xatosi');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <p className="text-xl sm:text-2xl font-bold text-accent">barberbot<span className="text-primary">.uz</span></p>
          <p className="text-xs text-dim mt-1">Admin panelga kirish</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface rounded-xl border border-surface-lighter p-4 sm:p-6">
          {error && (
            <div className="mb-3 p-2 bg-red-50 border border-red-200 text-red-600 dark:bg-red-900/30 dark:border-red-700/50 dark:text-red-400 rounded-lg text-xs">
              {error}
            </div>
          )}

          <div className="mb-3">
            <label className="block text-xs font-medium text-label mb-1">Email yoki telefon</label>
            <input
              type="text"
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              className="w-full px-3 py-2 bg-surface border border-surface-lighter rounded-lg text-sm text-accent placeholder-dim focus:ring-2 focus:ring-primary outline-none"
              placeholder="admin@barberbot.uz yoki +998..."
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-xs font-medium text-label mb-1">Parol</label>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-primary-600 disabled:opacity-50 transition-colors"
          >
            {isLoading ? 'Kirish...' : 'Kirish'}
          </button>
        </form>
      </div>
    </div>
  );
}
