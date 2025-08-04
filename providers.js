import { AuthProvider } from './context/auth';

export function Providers({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
