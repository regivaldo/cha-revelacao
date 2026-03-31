import { useAuthStore } from "@/stores/auth-store";
import { LoginScreen } from "@/components/login-screen";
import { BetScreen } from "@/components/bet-screen";

export function App() {
  const { user, loading } = useAuthStore();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">👶</div>
          <p className="text-gray-400">Carregando...</p>
        </div>
      </div>
    );
  }

  return user ? <BetScreen /> : <LoginScreen />;
}
