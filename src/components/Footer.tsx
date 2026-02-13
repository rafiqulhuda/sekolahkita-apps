import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-white border-t pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="bg-primary p-1.5 rounded-lg">
                                <svg
                                    className="w-5 h-5 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 14l9-5-9-5-9 5 9 5z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                                    />
                                </svg>
                            </div>
                            <span className="text-xl font-bold text-primary">EduPilih</span>
                        </Link>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            Platform rekomendasi sekolah terpercaya di Indonesia. Membantu siswa
                            menemukan jalan menuju masa depan gemilang.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 bg-gray-100 rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
                                <Facebook size={18} />
                            </Link>
                            <Link href="#" className="p-2 bg-gray-100 rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
                                <Twitter size={18} />
                            </Link>
                            <Link href="#" className="p-2 bg-gray-100 rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
                                <Instagram size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* Layanan */}
                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Layanan</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li>
                                <Link href="#" className="hover:text-primary">Cari SMA</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary">Cari SMK</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary">Beasiswa Pendidikan</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary">Tes Minat Bakat</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Perusahaan */}
                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Perusahaan</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li>
                                <Link href="#" className="hover:text-primary">Tentang Kami</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary">Karir</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary">Kebijakan Privasi</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary">Syarat & Ketentuan</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Hubungi Kami */}
                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Hubungi Kami</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-primary" />
                                <span>halo@edupilih.id</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-primary" />
                                <span>+62 21 5555 1234</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                                <span>Jl. Pendidikan No. 45, Jakarta Selatan</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                    <p>© 2024 EduPilih Indonesia. Semua hak dilindungi.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-primary">Keamanan</Link>
                        <Link href="#" className="hover:text-primary">Cookies</Link>
                        <Link href="#" className="hover:text-primary">Aksesibilitas</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
