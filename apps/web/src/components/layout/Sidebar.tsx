import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import {
  LayoutDashboard,
  CalendarDays,
  Scissors,
  Sparkles,
  Users,
  Bot,
  Store,
  UserCog,
  LogOut,
  Sun,
  Moon,
  X,
} from 'lucide-react';

const salonAdminLinks = [
  { to: '/private/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/private/admin/bookings', label: 'Bandlar', icon: CalendarDays },
  { to: '/private/admin/barbers', label: 'Sartaroshlar', icon: Scissors },
  { to: '/private/admin/services', label: 'Xizmatlar', icon: Sparkles },
  { to: '/private/admin/clients', label: 'Mijozlar', icon: Users },
  { to: '/private/admin/bot', label: 'Telegram Bot', icon: Bot },
];

const superAdminLinks = [
  { to: '/private/admin/salons', label: 'Salonlar', icon: Store },
  { to: '/private/admin/admins', label: 'Adminlar', icon: UserCog },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { admin, logout } = useAuthStore();
  const { theme, toggle } = useThemeStore();
  const isSuperAdmin = admin?.role === 'superadmin';

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary/15 text-primary'
        : 'text-muted hover:bg-surface-lighter hover:text-accent'
    }`;

  const handleNavClick = () => {
    onClose?.();
  };

  return (
    <aside className="w-64 bg-surface border-r border-surface-lighter min-h-screen flex flex-col">
      <div className="p-6 border-b border-surface-lighter flex items-center justify-between">
        <div>
          <p className="text-xl font-bold text-accent">barberbot<span className="text-primary">.uz</span></p>
          <p className="text-xs text-dim mt-1">
            {isSuperAdmin ? 'Platform Admin' : 'Salon Admin'}
          </p>
        </div>
        <button onClick={onClose} className="lg:hidden p-1 rounded-lg hover:bg-surface-lighter text-muted">
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {isSuperAdmin && (
          <>
            <p className="px-4 py-2 text-xs font-semibold text-dim uppercase tracking-wider">Platform</p>
            {superAdminLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} onClick={handleNavClick}>
                <link.icon size={18} />
                {link.label}
              </NavLink>
            ))}
            <div className="my-3 border-t border-surface-lighter" />
          </>
        )}

        {admin?.salonId && (
          <>
            <p className="px-4 py-2 text-xs font-semibold text-dim uppercase tracking-wider">Salon</p>
            {salonAdminLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/private/admin'} onClick={handleNavClick}>
                <link.icon size={18} />
                {link.label}
              </NavLink>
            ))}
          </>
        )}
      </nav>

      <div className="p-4 border-t border-surface-lighter">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-primary/15 text-primary rounded-full flex items-center justify-center text-sm font-bold shrink-0">
            {admin?.name?.charAt(0) || '?'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-accent truncate">{admin?.name}</p>
            <p className="text-xs text-dim truncate">{admin?.email}</p>
          </div>
        </div>
        <button
          onClick={toggle}
          className="w-full flex items-center gap-2 text-left px-4 py-2 text-sm text-muted hover:bg-surface-lighter rounded-lg transition-colors mb-1"
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          {theme === 'light' ? 'Qorong\'i rejim' : 'Yorug\' rejim'}
        </button>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-lg transition-colors"
        >
          <LogOut size={16} />
          Chiqish
        </button>
      </div>
    </aside>
  );
}
