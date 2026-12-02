
import { useAuthStore } from './Store/useAuthStore';
import { Navigate, Outlet } from 'react-router';


export default function ProtectedRouter() {
    const token = useAuthStore((state) => state.token);
    if (!token) {
       return <Navigate to="/login"  />;
    }
  return <Outlet/>;
}
