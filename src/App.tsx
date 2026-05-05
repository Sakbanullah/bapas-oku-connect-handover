import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/lib/auth-context";
import Index from "./pages/Index";
import Login from "./pages/Login";
import BeritaList from "./pages/BeritaList";
import BeritaDetail from "./pages/BeritaDetail";
import NotFound from "./pages/NotFound";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import BeritaPage from "./pages/dashboard/BeritaPage";
import SurveyCarouselPage from "./pages/dashboard/SurveyCarouselPage";
import PegawaiPage from "./pages/dashboard/PegawaiPage";
import KlienPage from "./pages/dashboard/KlienPage";
import JobsPage from "./pages/dashboard/JobsPage";
import ActivityLogPage from "./pages/dashboard/ActivityLogPage";
import SuratKeluarPage from "./pages/dashboard/SuratKeluarPage";
import SuratMasukPage from "./pages/dashboard/SuratMasukPage";
import BukuSuratPage from "./pages/dashboard/BukuSuratPage";
import KodeTipePage from "./pages/dashboard/KodeTipePage";
import ExportPage from "./pages/dashboard/ExportPage";
import ProfilePage from "./pages/dashboard/ProfilePage";
import RegistrasiKlienPage from "./pages/dashboard/RegistrasiKlienPage";
import WajibLaporDashboardPage from "./pages/dashboard/WajibLaporPage";
import BukuTamuPage from "./pages/dashboard/BukuTamuPage";
import RegistrationPage from "./pages/RegistrationPage";
import WajibLaporPage from "./pages/WajibLaporPage";
import GuestBookPage from "./pages/GuestBookPage";
import SambutanPage from "./pages/profile/SambutanPage";
import StrukturOrganisasiPage from "./pages/profile/StrukturOrganisasiPage";
import VisiMisiPage from "./pages/profile/VisiMisiPage";
import TugasFungsiPage from "./pages/profile/TugasFungsiPage";
import SejarahSingkatPage from "./pages/profile/SejarahSingkatPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/buku-tamu" element={<GuestBookPage />} />
            <Route path="/registrasi-klien" element={<RegistrationPage />} />
            <Route path="/wajib-lapor" element={<WajibLaporPage />} />
            <Route path="/portal-auth-bapas" element={<Login />} />
            <Route path="/berita" element={<BeritaList />} />
            <Route path="/berita/:id" element={<BeritaDetail />} />
            <Route path="/profil/sambutan" element={<SambutanPage />} />
            <Route
              path="/profil/struktur-organisasi"
              element={<StrukturOrganisasiPage />}
            />
            <Route path="/profil/visi-dan-misi" element={<VisiMisiPage />} />
            <Route
              path="/profil/tugas-dan-fungsi"
              element={<TugasFungsiPage />}
            />
            <Route
              path="/profil/sejarah-singkat"
              element={<SejarahSingkatPage />}
            />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="berita" element={<BeritaPage />} />
              <Route path="survey-carousel" element={<SurveyCarouselPage />} />
              <Route path="pegawai" element={<PegawaiPage />} />
              <Route path="klien" element={<KlienPage />} />
            <Route path="jobs" element={<JobsPage />} />
            <Route path="surat-keluar" element={<SuratKeluarPage />} />
            <Route path="surat-masuk" element={<SuratMasukPage />} />
            <Route path="buku-surat" element={<BukuSuratPage />} />
            <Route path="kode-tipe" element={<KodeTipePage />} />
            <Route path="registrasi-klien" element={<RegistrasiKlienPage />} />
            <Route path="wajib-lapor" element={<WajibLaporDashboardPage />} />
            <Route path="buku-tamu" element={<BukuTamuPage />} />
            <Route path="profile" element={<ProfilePage />} />
              <Route path="export" element={<ExportPage />} />
              <Route path="activity-log" element={<ActivityLogPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
