import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, Apple, TrendingUp, User } from 'lucide-react';

const navItems = [
  { to: '/client', icon: Home, label: 'Home', end: true },
  { to: '/client/workout', icon: Dumbbell, label: 'Workout' },
  { to: '/client/nutrition', icon: Apple, label: 'Nutrition' },
  { to: '/client/progress', icon: TrendingUp, label: 'Progress' },
  { to: '/client/profile', icon: User, label: 'Profile' },
];

export default function ClientNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-forge-card/95 backdrop-blur-lg border-t border-forge-border z-50 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2 px-2">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-forge-accent'
                  : 'text-forge-muted hover:text-forge-text'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`relative ${isActive ? 'scale-110' : ''} transition-transform duration-200`}>
                  <Icon className="w-5 h-5" />
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-forge-accent rounded-full" />
                  )}
                </div>
                <span className="text-[10px] font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
