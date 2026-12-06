import React, { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import {
  Shield,
  Key,
  Lock,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const ProfilePage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Password baru dan konfirmasi tidak cocok.",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal mengganti password");
      }

      toast({
        title: "Berhasil",
        description: "Password Anda telah diperbarui.",
      });
      setFormData({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Gagal",
        description: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-lg shadow-primary/5">
            <Shield size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Profil Pengguna
            </h1>
            <p className="text-muted-foreground">
              Kelola informasi akun dan keamanan Anda
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* User Info Card */}
          <Card className="md:col-span-1 border-primary/10 shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Informasi Akun
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                  Nama Lengkap
                </Label>
                <p className="font-semibold text-lg">{user?.name}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                  Username
                </Label>
                <p className="font-medium text-primary bg-primary/10 px-2 py-0.5 rounded inline-block">
                  @{user?.username}
                </p>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                  Role / Jabatan
                </Label>
                <p className="text-sm font-medium capitalize py-1 px-3 bg-muted rounded-full w-fit">
                  {user?.role.replace("_", " ")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Change Password Card */}
          <Card className="md:col-span-2 border-primary/10 shadow-xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Key size={120} className="rotate-12" />
            </div>

            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  Ganti Password
                </CardTitle>
                <CardDescription>
                  Pastikan password baru Anda kuat dan sulit ditebak untuk
                  keamanan akun.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 relative z-10">
                <div className="space-y-2">
                  <Label htmlFor="oldPassword">Password Saat Ini</Label>
                  <Input
                    id="oldPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.oldPassword}
                    onChange={handleChange}
                    required
                    className="bg-background/80 focus-visible:ring-primary shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">Password Baru</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.newPassword}
                    onChange={handleChange}
                    required
                    className="bg-background/80 focus-visible:ring-primary shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">
                    Konfirmasi Password Baru
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="bg-background/80 focus-visible:ring-primary shadow-sm"
                  />
                </div>
              </CardContent>
              <CardFooter className="bg-muted/50 py-4 border-t gap-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-40 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    "Simpan Password"
                  )}
                </Button>
                <div className="flex items-center gap-2 text-xs text-muted-foreground animate-in fade-in duration-1000">
                  <AlertCircle size={14} className="text-amber-500" />
                  Sesi login tidak akan berakhir setelah ganti password.
                </div>
              </CardFooter>
            </form>
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
