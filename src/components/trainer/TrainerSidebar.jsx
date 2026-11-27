import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  ListChecks,
  Apple,
  LogOut,
  Flame,
  X,
} from 'lucide-react';

const navItems = [
  { to: '/trainer', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/trainer/clients', icon: Users, label: 'Clients' },
  { to: '/trainer/workouts', icon: Dumbbell, label: 'Workouts' },
  { to: '/trainer/exercises', icon: ListChecks, label: 'Exercises' },
  { to: '/trainer/nutrition', icon: Apple, label: 'Nutrition' },
];

export default function TrainerSidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavClick = () => {
    onClose?.();
  };

  return (
    <aside className={`
      fixed left-0 top-0 bottom-0 w-64 bg-forge-card border-r border-forge-border flex flex-col z-40
      transition-transform duration-300 ease-in-out
      lg:translate-x-0
      ${open ? 'translate-x-0' : '-translate-x-full'}
    `}>
      {/* Logo */}
      <div className="px-6 py-5 border-b border-forge-border flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-forge-accent/10 rounded-xl flex items-center justify-center">
            <Flame className="w-5 h-5 text-forge-accent" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-forge-text tracking-tight">FORGE</h1>
            <p className="text-[10px] text-forge-muted">Coach Dashboard</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg hover:bg-forge-surface transition-colors"
        >
          <X className="w-4 h-4 text-forge-muted" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={handleNavClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                isActive
                  ? 'bg-forge-accent/10 text-forge-accent'
                  : 'text-forge-muted hover:text-forge-text hover:bg-forge-surface'
              }`
            }
          >
            <Icon className="w-[18px] h-[18px]" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Profile & Logout */}
      <div className="px-3 py-4 border-t border-forge-border space-y-1">
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div className="w-8 h-8 bg-forge-accent/10 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-forge-accent">
              {user.firstName[0]}{user.lastName[0]}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-forge-text truncate">{user.firstName} {user.lastName}</p>
            <p className="text-[10px] text-forge-muted truncate">{user.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-forge-muted hover:text-forge-danger hover:bg-forge-surface transition-all duration-200 w-full"
        >
          <LogOut className="w-[18px] h-[18px]" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
