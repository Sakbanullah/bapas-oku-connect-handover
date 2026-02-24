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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      toast({ title: "Login Berhasil", description: "Selamat datang di dashboard." });
      navigate("/dashboard");
    } else {
      toast({ title: "Login Gagal", description: "Username atau password salah.", variant: "destructive" });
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
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Masukkan username" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Masukkan password" required />
          </div>
          <button type="submit" className="w-full h-10 bg-navy text-primary-foreground rounded-md font-semibold text-sm hover:bg-navy-light transition-colors flex items-center justify-center gap-2">
            <LogIn size={16} /> Masuk
          </button>
          <div className="border-t border-border pt-4">
            <p className="text-xs text-muted-foreground mb-2">Akun Demo:</p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p><strong>Admin:</strong> admin / admin123</p>
              <p><strong>Operator:</strong> operator / operator123</p>
              <p><strong>Petugas Surat:</strong> surat / surat123</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
