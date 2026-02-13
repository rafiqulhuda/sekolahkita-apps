import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, BookOpen, Wrench, Globe, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import HomeSearchForm from "@/components/HomeSearchForm";
import { Badge } from "@/components/ui/Badge";
import { schools } from "@/lib/data";

export default function Home() {
  const featuredSchools = schools.slice(0, 4);

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white pt-20 pb-32">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight">
            Temukan Masa Depanmu di <br />
            <span className="text-primary">Sekolah Impian.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Dapatkan rekomendasi sekolah terbaik berdasarkan minat, bakat, dan
            lokasi terdekat untuk pendidikan lanjutanmu.
          </p>

          <HomeSearchForm />
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 -mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-xl shadow-md border hover:border-primary/50 transition-all group cursor-pointer">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">SMA</h3>
            <p className="text-slate-600">
              Pendidikan menengah atas dengan fokus pada persiapan akademik tinggi.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border hover:border-primary/50 transition-all group cursor-pointer">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
              <Wrench className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">SMK</h3>
            <p className="text-slate-600">
              Pendidikan kejuruan yang mempersiapkanmu langsung ke dunia kerja.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border hover:border-primary/50 transition-all group cursor-pointer">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
              <Globe className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">International</h3>
            <p className="text-slate-600">
              Kurikulum global dengan fasilitas berstandar internasional.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Schools */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Sekolah Unggulan</h2>
            <p className="text-slate-600">Rekomendasi terbaik berdasarkan rating dan prestasi terkini.</p>
          </div>
          <Link href="/search">
            <Button variant="ghost" className="gap-2">
              Lihat Semua <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredSchools.map((school) => (
            <Card key={school.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 w-full">
                <Image
                  src={school.imageUrl}
                  alt={school.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-sm font-bold flex items-center gap-1">
                  ⭐ {school.rating}
                </div>
              </div>
              <CardContent className="p-5">
                <div className="flex gap-2 mb-3">
                  <Badge variant="secondary" className="text-[10px] uppercase">{school.type}</Badge>
                  <Badge variant="outline" className="text-[10px] border-green-200 bg-green-50 text-green-700">AKREDITASI {school.accreditation}</Badge>
                </div>
                <h3 className="font-bold text-lg mb-1 truncate" title={school.name}>{school.name}</h3>
                <div className="flex items-center gap-1 text-slate-500 text-sm mb-4">
                  <MapPin className="h-3 w-3" />
                  <span className="truncate">{school.location}</span>
                </div>
                <Link href={`/schools/${school.id}`} className="w-full">
                  <Button variant="outline" className="w-full">
                    Lihat Detail
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Cara Kerja Rekomendasi Kami</h2>
          <p className="text-slate-600">3 langkah mudah untuk menemukan sekolah yang paling sesuai dengan dirimu.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10"></div>

          <div className="text-center">
            <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-sm">
              <span className="text-3xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Input Profil</h3>
            <p className="text-slate-600 text-sm px-4">
              Isi data minat, nilai akademik, dan preferensi lokasi tempat tinggalmu.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-sm">
              <span className="text-3xl font-bold text-primary">2</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Bandingkan</h3>
            <p className="text-slate-600 text-sm px-4">
              Sistem kami akan membandingkan ribuan sekolah secara real-time berdasarkan profilmu.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-sm">
              <span className="text-3xl font-bold text-primary">3</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Dapat Rekomendasi</h3>
            <p className="text-slate-600 text-sm px-4">
              Dapatkan daftar 5 sekolah terbaik yang paling cocok untuk masa depanmu.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2940&auto=format&fit=crop"
              alt="Students discussion"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Mengapa Memilih EduPilih?</h2>

            <div className="flex gap-4">
              <div className="bg-blue-100 p-3 rounded-lg h-fit">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Akurasi Data Terjamin</h3>
                <p className="text-slate-600 text-sm">Kami memperbarui database sekolah secara berkala langsung dari Dapodik dan BAN-S/M.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-blue-100 p-3 rounded-lg h-fit">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Rekomendasi Personal</h3>
                <p className="text-slate-600 text-sm">Teknologi AI kami menyesuaikan setiap pilihan dengan potensi unik masing-masing siswa.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-blue-100 p-3 rounded-lg h-fit">
                <ArrowRight className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">100% Gratis</h3>
                <p className="text-slate-600 text-sm">Layanan kami sepenuhnya gratis bagi siswa dan orang tua untuk membantu mencerdaskan bangsa.</p>
              </div>
            </div>

            <Button size="lg">Coba Sekarang Juga</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
