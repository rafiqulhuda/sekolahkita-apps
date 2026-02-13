"use client";

import Link from 'next/link';
import { Button } from './ui/Button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="border-b bg-white sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="bg-primary p-1.5 rounded-lg">
                        <svg
                            className="w-6 h-6 text-white"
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
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                            />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-primary">EduPilih</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/search" className="text-sm font-medium hover:text-primary">
                        Cari Sekolah
                    </Link>
                    <Link href="#" className="text-sm font-medium hover:text-primary">
                        Beasiswa
                    </Link>
                    <Link href="#" className="text-sm font-medium hover:text-primary">
                        Tentang Kami
                    </Link>
                    <Link href="#" className="text-sm font-medium hover:text-primary">
                        Kontak
                    </Link>
                </div>

                {/* CTA Button */}
                <div className="hidden md:block">
                    <Button>Masuk / Daftar</Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-600"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden border-t p-4 bg-white absolute w-full shadow-lg">
                    <div className="flex flex-col gap-4">
                        <Link
                            href="/search"
                            className="text-sm font-medium hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            Cari Sekolah
                        </Link>
                        <Link
                            href="#"
                            className="text-sm font-medium hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            Beasiswa
                        </Link>
                        <Link
                            href="#"
                            className="text-sm font-medium hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            Tentang Kami
                        </Link>
                        <Link
                            href="#"
                            className="text-sm font-medium hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            Kontak
                        </Link>
                        <Button className="w-full">Masuk / Daftar</Button>
                    </div>
                </div>
            )}
        </nav>
    );
}
