import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Shield, LogIn } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const result = await login(username, password);

      if (result.success) {
        toast({
          title: "Login Berhasil",
          description: "Selamat datang di dashboard.",
        });
        
        const saved = localStorage.getItem("bapas_user");
        const u = saved ? JSON.parse(saved) : null;
        if (u?.role === "petugas_surat") {
          navigate("/dashboard/surat-keluar");
        } else if (u?.role === "operator") {
          navigate("/dashboard/berita");
        } else {
          navigate("/dashboard");
        }
      } else if (result.reason === "network") {
        toast({
          title: "Server tidak terhubung",
          description: "Pastikan backend aktif di port 5000 lalu coba lagi.",
          variant: "destructive",
        });
      } else if (result.reason === "invalid_credentials") {
        toast({
          title: "Login Gagal",
          description: "Username atau password salah.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Login gagal",
          description: "Terjadi kendala pada server. Silakan coba lagi.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-dark via-navy to-navy-light p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center mb-4">
            <Shield className="w-10 h-10 text-gold" />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground">BAPAS Kelas II OKU Induk</h1>
          <p className="text-primary-foreground/60 text-sm mt-1">Masuk ke Dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 shadow-2xl space-y-5">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Username</label>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Masukkan username" required disabled={isLoading} />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Masukkan password" required disabled={isLoading} />
          </div>
          <button type="submit" disabled={isLoading} className="w-full h-10 bg-navy text-primary-foreground rounded-md font-semibold text-sm hover:bg-navy-light transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
            <LogIn size={16} /> {isLoading ? "Memproses..." : "Masuk"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
