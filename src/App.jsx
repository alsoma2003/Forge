import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WorkoutProvider } from './context/WorkoutContext';
import LoginPage from './pages/auth/LoginPage';
import ClientLayout from './components/client/ClientLayout';
import TrainerLayout from './components/trainer/TrainerLayout';
import ClientHome from './pages/client/ClientHome';
import ClientWorkout from './pages/client/ClientWorkout';
import ClientWorkoutDetail from './pages/client/ClientWorkoutDetail';
import ClientActiveWorkout from './pages/client/ClientActiveWorkout';
import ClientNutrition from './pages/client/ClientNutrition';
import ClientProgress from './pages/client/ClientProgress';
import ClientProfile from './pages/client/ClientProfile';
import TrainerDashboard from './pages/trainer/TrainerDashboard';
import TrainerClients from './pages/trainer/TrainerClients';
import TrainerClientDetail from './pages/trainer/TrainerClientDetail';
import TrainerWorkouts from './pages/trainer/TrainerWorkouts';
import TrainerExercises from './pages/trainer/TrainerExercises';
import TrainerNutrition from './pages/trainer/TrainerNutrition';

function ProtectedRoute({ children, requiredRole }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'trainer' ? '/trainer' : '/client'} replace />;
  }
  return children;
}

function AppRoutes() {
  const { user, isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={
        isAuthenticated
          ? <Navigate to={user.role === 'trainer' ? '/trainer' : '/client'} replace />
          : <LoginPage />
      } />

      {/* Client Routes */}
      <Route path="/client" element={
        <ProtectedRoute requiredRole="client">
          <WorkoutProvider>
            <ClientLayout />
          </WorkoutProvider>
        </ProtectedRoute>
      }>
        <Route index element={<ClientHome />} />
        <Route path="workout" element={<ClientWorkout />} />
        <Route path="workout/:dayId" element={<ClientWorkoutDetail />} />
        <Route path="workout/active" element={<ClientActiveWorkout />} />
        <Route path="nutrition" element={<ClientNutrition />} />
        <Route path="progress" element={<ClientProgress />} />
        <Route path="profile" element={<ClientProfile />} />
      </Route>

      {/* Trainer Routes */}
      <Route path="/trainer" element={
        <ProtectedRoute requiredRole="trainer">
          <TrainerLayout />
        </ProtectedRoute>
      }>
        <Route index element={<TrainerDashboard />} />
        <Route path="clients" element={<TrainerClients />} />
        <Route path="clients/:clientId" element={<TrainerClientDetail />} />
        <Route path="workouts" element={<TrainerWorkouts />} />
        <Route path="exercises" element={<TrainerExercises />} />
        <Route path="nutrition" element={<TrainerNutrition />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
