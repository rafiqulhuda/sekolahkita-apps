import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Star, CheckCircle, Globe, Phone, Mail, Clock, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { schools } from '@/lib/data';

interface PageProps {
    params: {
        id: string;
    };
}

// In Next.js 15+, params is a Promise. 
// However, since we are using Next.js 14 in the plan/setup (implied by "latest"), 
// and the types show "16.1.6" in package.json (mock response), 
// we should handle params as a Promise if it's the very latest canary or v15.
// For standard App Router usage in stable versions, it's often just { params }: PageProps.
// To be safe and modern:
export default async function SchoolDetailPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const school = schools.find((s) => s.id === id);

    if (!school) {
        notFound();
    }

    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Hero / Cover Image */}
            <div className="relative h-[400px] w-full">
                <Image
                    src={school.imageUrl}
                    alt={school.name}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-10 text-white">
                    <Link href="/search" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="h-4 w-4 mr-2" /> Kembali ke Pencarian
                    </Link>
                    <div className="flex gap-4 mb-4">
                        <Badge className="bg-blue-600 hover:bg-blue-700 border-none text-white">{school.type}</Badge>
                        <Badge className="bg-green-600 hover:bg-green-700 border-none text-white">Akreditasi {school.accreditation}</Badge>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{school.name}</h1>
                    <div className="flex flex-wrap items-center gap-6 text-white/90">
                        <div className="flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-blue-400" />
                            <span>{school.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                            <span>{school.rating} / 5.0</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-green-400">{school.price}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-10">
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-slate-900">Tentang Sekolah</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">
                            {school.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-slate-900">Keunggulan & Fasilitas</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                "Kurikulum Terakreditasi A",
                                "Fasilitas Laboratorium Lengkap",
                                "Ekstrakurikuler Beragam",
                                "Lingkungan Belajar Kondusif",
                                "Tenaga Pengajar Profesional",
                                "Akses Transportasi Mudah"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border">
                                    <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                                    <span className="text-slate-700">{item}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-slate-900">Galeri Foto</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {/* Placeholders for gallery */}
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="relative h-40 rounded-lg overflow-hidden bg-slate-200">
                                    <Image
                                        src={`https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3`}
                                        alt="Gallery"
                                        fill
                                        className="object-cover hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border shadow-sm sticky top-24">
                        <h3 className="font-bold text-xl mb-6">Informasi Kontak</h3>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-blue-50 p-2 rounded-lg">
                                    <Globe className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Website</p>
                                    <a href="#" className="text-primary hover:underline font-medium">www.sekolah.sch.id</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-blue-50 p-2 rounded-lg">
                                    <Phone className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Telepon</p>
                                    <p className="font-medium text-slate-900">(021) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-blue-50 p-2 rounded-lg">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Email</p>
                                    <p className="font-medium text-slate-900">info@sekolah.sch.id</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-blue-50 p-2 rounded-lg">
                                    <Clock className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Jam Operasional</p>
                                    <p className="font-medium text-slate-900">Senin - Jumat, 07:00 - 15:00</p>
                                </div>
                            </div>
                        </div>

                        <Button className="w-full h-12 text-lg" size="lg">
                            Daftar Sekarang
                        </Button>
                        <Button variant="outline" className="w-full mt-3">
                            Jadwalkan Kunjungan
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
