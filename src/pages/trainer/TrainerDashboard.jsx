import { useNavigate } from 'react-router-dom';
import { getClients } from '../../data/users';
import { getRecentActivity, getWorkoutCompletion } from '../../data/progress';
import { Users, Dumbbell, TrendingUp, AlertTriangle, Activity, ChevronRight } from 'lucide-react';

export default function TrainerDashboard() {
  const navigate = useNavigate();
  const clients = getClients();
  const activity = getRecentActivity();

  const activeClients = clients.filter(c => c.status === 'active' || c.status === 'attention');
  const attentionClients = clients.filter(c => c.status === 'attention');

  const totalWorkoutsThisWeek = clients.reduce((sum, c) => {
    const comp = getWorkoutCompletion(c.id);
    return sum + comp.thisWeek;
  }, 0);

  const avgCompliance = Math.round(
    clients.reduce((sum, c) => sum + getWorkoutCompletion(c.id).percentage, 0) / clients.length
  );

  const stats = [
    { label: 'Active Clients', value: activeClients.length, icon: Users, color: 'text-forge-accent' },
    { label: 'Workouts This Week', value: totalWorkoutsThisWeek, icon: Dumbbell, color: 'text-blue-400' },
    { label: 'Avg. Compliance', value: `${avgCompliance}%`, icon: TrendingUp, color: 'text-forge-success' },
    { label: 'Need Attention', value: attentionClients.length, icon: AlertTriangle, color: 'text-forge-warning' },
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case 'workout': return '💪';
      case 'weight': return '⚖️';
      case 'pr': return '🏆';
      case 'missed': return '⚠️';
      default: return '📋';
    }
  };

  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId);
    return client ? `${client.firstName} ${client.lastName}` : 'Unknown';
  };

  const getTimeAgo = (timestamp) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-forge-text">Dashboard</h1>
        <p className="text-forge-muted text-sm mt-0.5">Welcome back, Coach</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-forge-card border border-forge-border rounded-xl p-4 md:p-5 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-xl md:text-2xl font-bold text-forge-text">{value}</p>
            <p className="text-[10px] md:text-xs text-forge-muted mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Recent Activity */}
        <div className="bg-forge-card border border-forge-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-forge-accent" />
              <h3 className="text-sm font-semibold text-forge-text">Client Activity</h3>
            </div>
          </div>
          <div className="space-y-3">
            {activity.slice(0, 6).map((act) => (
              <div key={act.id} className="flex items-start gap-3">
                <span className="text-sm mt-0.5">{getActivityIcon(act.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-forge-text">
                    <span className="font-medium">{getClientName(act.clientId)}</span>
                    {' '}{act.message.replace(getClientName(act.clientId), '').toLowerCase()}
                  </p>
                  <p className="text-[10px] text-forge-muted">{getTimeAgo(act.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clients Requiring Attention */}
        <div className="bg-forge-card border border-forge-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-forge-warning" />
              <h3 className="text-sm font-semibold text-forge-text">Needs Attention</h3>
            </div>
          </div>
          {attentionClients.length > 0 ? (
            <div className="space-y-3">
              {attentionClients.map((client) => {
                const comp = getWorkoutCompletion(client.id);
                return (
                  <button
                    key={client.id}
                    onClick={() => navigate(`/trainer/clients/${client.id}`)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl bg-forge-surface border border-forge-border hover:border-forge-warning/30 transition-colors text-left"
                  >
                    <div className="w-9 h-9 bg-forge-warning/10 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold text-forge-warning">
                        {client.firstName[0]}{client.lastName[0]}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-forge-text">{client.firstName} {client.lastName}</p>
                      <p className="text-xs text-forge-warning">{comp.percentage}% compliance</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-forge-muted" />
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-forge-muted">All clients on track!</p>
          )}

          {/* Quick client list */}
          <div className="mt-4 pt-4 border-t border-forge-border">
            <button
              onClick={() => navigate('/trainer/clients')}
              className="w-full flex items-center justify-center gap-2 text-sm text-forge-accent hover:underline"
            >
              View All Clients
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
