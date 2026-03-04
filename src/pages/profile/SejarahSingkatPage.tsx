import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ProfileHero from "./ProfileHero";

const SejarahSingkatPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProfileHero title="Sejarah Singkat" />

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <section className="bg-card border border-border rounded-xl shadow-sm p-5 md:p-7 space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Sejarah BAPAS Kelas II OKU Induk
            </h2>
            <p className="text-muted-foreground leading-7 text-justify">
              Sejarah berdirinya Balai Pemasyarakatan (Bapas) Kelas II OKU Induk
              tidak terlepas dari perkembangan sistem pemasyarakatan di
              Indonesia yang menitikberatkan pada pembinaan, pembimbingan, dan
              pengawasan terhadap klien pemasyarakatan di luar lembaga
              pemasyarakatan. Kehadiran Bapas merupakan bagian dari implementasi
              sistem pemasyarakatan yang mengedepankan reintegrasi sosial bagi
              warga binaan agar dapat kembali ke tengah masyarakat secara
              bertanggung jawab.
            </p>
            <p className="text-muted-foreground leading-7 text-justify">
              Pada awal pembentukannya, Bapas Kelas II OKU Induk berada di bawah
              naungan Kementerian Hukum dan Hak Asasi Manusia Republik Indonesia
              sebagai instansi yang menyelenggarakan urusan pemerintahan di
              bidang hukum dan hak asasi manusia. Pembentukan Bapas ini
              bertujuan untuk memperluas jangkauan pelayanan pemasyarakatan,
              khususnya dalam pelaksanaan pembimbingan klien dewasa maupun anak
              di wilayah Kabupaten Ogan Komering Ulu (OKU) dan sekitarnya.
            </p>
            <p className="text-muted-foreground leading-7 text-justify">
              Seiring dengan meningkatnya kebutuhan layanan pemasyarakatan di
              daerah serta bertambahnya jumlah klien yang memerlukan
              pendampingan, keberadaan Bapas Kelas II OKU Induk menjadi semakin
              strategis. Lembaga ini menjalankan fungsi penelitian
              kemasyarakatan (litmas), pendampingan pada setiap tahapan proses
              peradilan, pembimbingan selama menjalani program integrasi seperti
              pembebasan bersyarat, cuti bersyarat, serta pengawasan terhadap
              klien yang menjalani pidana di luar lembaga.
            </p>
            <p className="text-muted-foreground leading-7 text-justify">
              Dalam perkembangannya, terjadi perubahan struktur kelembagaan di
              tingkat nasional yang berdampak pada penyesuaian organisasi dan
              tata kerja satuan kerja pemasyarakatan. Berdasarkan kebijakan
              restrukturisasi dan perubahan nomenklatur kementerian, Bapas Kelas
              II OKU Induk kini tidak lagi berada di bawah naungan Kementerian
              Hukum dan Hak Asasi Manusia Republik Indonesia, melainkan berada
              di bawah kementerian yang membidangi urusan pemasyarakatan sesuai
              dengan ketentuan peraturan perundang-undangan yang berlaku.
            </p>
            <p className="text-muted-foreground leading-7 text-justify">
              Perubahan tersebut tidak mengubah esensi tugas dan fungsi Bapas
              Kelas II OKU Induk sebagai garda terdepan dalam pelaksanaan
              pembimbingan kemasyarakatan. Hingga saat ini, Bapas Kelas II OKU
              Induk terus berkomitmen meningkatkan kualitas pelayanan,
              profesionalitas Pembimbing Kemasyarakatan, serta memperkuat
              sinergi dengan aparat penegak hukum, pemerintah daerah, dan
              masyarakat dalam mendukung tujuan sistem pemasyarakatan, yaitu
              membentuk klien yang sadar hukum, bertanggung jawab, dan mampu
              berintegrasi kembali secara positif di lingkungan sosialnya.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SejarahSingkatPage;
