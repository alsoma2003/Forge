import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getTrainer } from '../../data/users';
import { User, Mail, Calendar, Target, Bell, Scale, Lock, LogOut, ChevronRight } from 'lucide-react';

export default function ClientProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const trainer = getTrainer();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const settingsItems = [
    { icon: User, label: 'Personal Information', action: null },
    { icon: Bell, label: 'Notifications', action: null },
    { icon: Scale, label: 'Units (kg/lb)', action: null },
    { icon: Lock, label: 'Change Password', action: null },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 pb-4">
      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-forge-accent/10 rounded-full flex items-center justify-center">
          <span className="text-xl font-bold text-forge-accent">
            {user.firstName[0]}{user.lastName[0]}
          </span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-forge-text">{user.firstName} {user.lastName}</h1>
          <p className="text-sm text-forge-muted">{user.email}</p>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-forge-card border border-forge-border rounded-xl p-4">
          <Calendar className="w-4 h-4 text-forge-muted mb-2" />
          <p className="text-xs text-forge-muted">Member since</p>
          <p className="text-sm font-medium text-forge-text">
            {new Date(user.memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </p>
        </div>
        <div className="bg-forge-card border border-forge-border rounded-xl p-4">
          <Target className="w-4 h-4 text-forge-muted mb-2" />
          <p className="text-xs text-forge-muted">Goal</p>
          <p className="text-sm font-medium text-forge-text">{user.goal}</p>
        </div>
      </div>

      {/* Trainer Info */}
      <div className="bg-forge-card border border-forge-border rounded-xl p-4 mb-5">
        <p className="text-xs text-forge-muted mb-2">Your Trainer</p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-forge-accent/10 rounded-full flex items-center justify-center">
            <span className="text-sm font-bold text-forge-accent">
              {trainer.firstName[0]}{trainer.lastName[0]}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-forge-text">{trainer.firstName} {trainer.lastName}</p>
            <p className="text-xs text-forge-muted">{trainer.specializations.join(' • ')}</p>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-forge-card border border-forge-border rounded-xl overflow-hidden mb-5">
        {settingsItems.map(({ icon: Icon, label }, i) => (
          <button
            key={label}
            className={`w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-forge-surface transition-colors ${
              i < settingsItems.length - 1 ? 'border-b border-forge-border' : ''
            }`}
          >
            <Icon className="w-4 h-4 text-forge-muted" />
            <span className="flex-1 text-sm text-forge-text">{label}</span>
            <ChevronRight className="w-4 h-4 text-forge-muted" />
          </button>
        ))}
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 bg-forge-surface border border-forge-border rounded-xl px-4 py-3 text-forge-danger font-medium hover:bg-forge-danger/5 transition-colors"
      >
        <LogOut className="w-4 h-4" />
        Log Out
      </button>
    </div>
  );
}
