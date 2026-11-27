import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getClients } from '../../data/users';
import { getWorkoutCompletion } from '../../data/progress';
import { Search, Filter, ChevronRight } from 'lucide-react';

export default function TrainerClients() {
  const navigate = useNavigate();
  const clients = getClients();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGoal, setFilterGoal] = useState('all');

  const filteredClients = clients.filter(client => {
    const matchesSearch = `${client.firstName} ${client.lastName}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterGoal === 'all' || client.goal === filterGoal;
    return matchesSearch && matchesFilter;
  });

  const goals = [...new Set(clients.map(c => c.goal))];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-forge-text">Clients</h1>
          <p className="text-forge-muted text-sm mt-0.5">{clients.length} active clients</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-forge-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search clients..."
            className="w-full bg-forge-card border border-forge-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-forge-text placeholder-forge-muted/50 focus:outline-none focus:border-forge-accent/50"
          />
        </div>
        <select
          value={filterGoal}
          onChange={(e) => setFilterGoal(e.target.value)}
          className="bg-forge-card border border-forge-border rounded-xl px-4 py-2.5 text-sm text-forge-text focus:outline-none focus:border-forge-accent/50 appearance-none cursor-pointer"
        >
          <option value="all">All Goals</option>
          {goals.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      {/* Client List */}
      <div className="space-y-2">
        {filteredClients.map((client) => {
          const comp = getWorkoutCompletion(client.id);
          return (
            <button
              key={client.id}
              onClick={() => navigate(`/trainer/clients/${client.id}`)}
              className="w-full flex items-center gap-4 p-4 bg-forge-card border border-forge-border rounded-xl hover:border-forge-accent/30 transition-colors text-left"
            >
              {/* Avatar */}
              <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                client.status === 'attention' ? 'bg-forge-warning/10' : 'bg-forge-accent/10'
              }`}>
                <span className={`text-sm font-bold ${
                  client.status === 'attention' ? 'text-forge-warning' : 'text-forge-accent'
                }`}>
                  {client.firstName[0]}{client.lastName[0]}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-forge-text">
                  {client.firstName} {client.lastName}
                </p>
                <p className="text-xs text-forge-muted">{client.goal} • {client.currentWeight} kg</p>
              </div>

              {/* Compliance */}
              <div className="text-right shrink-0">
                <p className={`text-sm font-bold ${
                  comp.percentage >= 80 ? 'text-forge-success' :
                  comp.percentage >= 60 ? 'text-forge-warning' : 'text-forge-danger'
                }`}>
                  {comp.percentage}%
                </p>
                <p className="text-[10px] text-forge-muted">compliance</p>
              </div>

              {/* Status badge */}
              {client.status === 'attention' && (
                <span className="text-[10px] font-bold text-forge-warning bg-forge-warning/10 px-2 py-0.5 rounded-full shrink-0">
                  ATTENTION
                </span>
              )}

              <ChevronRight className="w-4 h-4 text-forge-muted shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
