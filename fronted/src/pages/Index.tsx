
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute.tsx';
import AdminPanel from '../components/AdminPanel';

const Index = () => {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <AdminPanel />
      </ProtectedRoute>
    </AuthProvider>
  );
};

export default Index;
