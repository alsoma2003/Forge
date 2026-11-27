import { Outlet, useLocation } from 'react-router-dom';
import ClientNav from './ClientNav';
import { useWorkout } from '../../context/WorkoutContext';

export default function ClientLayout() {
  const { activeWorkout } = useWorkout();
  const location = useLocation();
  const isActiveWorkout = location.pathname.includes('/workout/active');

  return (
    <div className="min-h-screen bg-forge-bg flex flex-col">
      <main className={`flex-1 ${!isActiveWorkout ? 'pb-20' : ''}`}>
        <div key={location.pathname} className="animate-fade-in">
          <Outlet />
        </div>
      </main>
      {!isActiveWorkout && !activeWorkout && <ClientNav />}
    </div>
  );
}
