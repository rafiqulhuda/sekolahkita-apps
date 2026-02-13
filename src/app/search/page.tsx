"use client";

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Search as SearchIcon, MapPin, Filter, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { schools } from '@/lib/data';

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    // Filter States
    const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
    const [locationTerm, setLocationTerm] = useState(searchParams.get('loc') || '');
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
    const [selectedAccreditation, setSelectedAccreditation] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<number>(50000000); // Max price

    // Filter Options
    const schoolTypes = ['SMA', 'SMK', 'University', 'International'];
    const accreditations = ['A', 'B', 'C', 'Unggul'];

    // Toggle handlers
    const toggleType = (type: string) => {
        setSelectedTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    const toggleAccreditation = (acc: string) => {
        setSelectedAccreditation(prev =>
            prev.includes(acc) ? prev.filter(a => a !== acc) : [...prev, acc]
        );
    };

    // Filter Logic
    const filteredSchools = useMemo(() => {
        return schools.filter(school => {
            const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesLocation = school.location.toLowerCase().includes(locationTerm.toLowerCase());
            const matchesType = selectedTypes.length === 0 || selectedTypes.includes(school.type);
            const matchesAccreditation = selectedAccreditation.length === 0 || selectedAccreditation.includes(school.accreditation);

            // Simple price filter logic (show if priceValue is less than or equal to range, or 0/Gratis)
            // Note: In a real app, logic might be more complex (monthly vs semester)
            // Here we just check if it's within the 'budget' broadly
            const matchesPrice = school.priceValue <= priceRange;

            return matchesSearch && matchesLocation && matchesType && matchesAccreditation && matchesPrice;
        });
    }, [searchTerm, locationTerm, selectedTypes, selectedAccreditation, priceRange]);

    // Update URL when search terms change (debounce could be added here but keeping simple for now)
    const handleSearch = () => {
        const params = new URLSearchParams();
        if (searchTerm) params.set('q', searchTerm);
        if (locationTerm) params.set('loc', locationTerm);
        router.push(`/search?${params.toString()}`);
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            {/* Header Search Band */}
            <div className="bg-white border-b py-8">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-6">Cari Sekolah Impianmu</h1>
                    <div className="flex gap-4 max-w-4xl bg-white">
                        <div className="relative flex-1">
                            <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <Input
                                placeholder="Cari nama sekolah..."
                                className="pl-10 h-12"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="relative flex-1 hidden md:block">
                            <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <Input
                                placeholder="Lokasi..."
                                className="pl-10 h-12"
                                value={locationTerm}
                                onChange={(e) => setLocationTerm(e.target.value)}
                            />
                        </div>
                        <Button size="lg" className="h-12 px-8" onClick={handleSearch}>Cari</Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 shrink-0 space-y-8 h-fit lg:sticky lg:top-24">
                    <div className="bg-white p-6 rounded-lg border shadow-sm space-y-6">
                        <div className="flex items-center gap-2 font-bold text-lg border-b pb-4">
                            <Filter className="h-5 w-5" /> Filter
                        </div>

                        {/* Tipe Sekolah */}
                        <div>
                            <h3 className="font-semibold mb-3">Tipe Sekolah</h3>
                            <div className="space-y-2">
                                {schoolTypes.map(type => (
                                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="rounded border-gray-300 text-primary focus:ring-primary"
                                            checked={selectedTypes.includes(type)}
                                            onChange={() => toggleType(type)}
                                        />
                                        <span className="text-sm text-slate-600">{type}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Akreditasi */}
                        <div>
                            <h3 className="font-semibold mb-3">Akreditasi</h3>
                            <div className="flex flex-wrap gap-2">
                                {accreditations.map(acc => (
                                    <button
                                        key={acc}
                                        onClick={() => toggleAccreditation(acc)}
                                        className={`px-3 py-1 text-sm border rounded-md transition-colors ${selectedAccreditation.includes(acc)
                                            ? 'bg-blue-50 border-primary text-primary font-medium'
                                            : 'bg-white border-gray-200 text-slate-600 hover:border-gray-300'
                                            }`}
                                    >
                                        {acc}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Estimasi Biaya */}
                        <div>
                            <h3 className="font-semibold mb-3">Estimasi Biaya</h3>
                            <input
                                type="range"
                                min="0"
                                max="50000000"
                                step="1000000"
                                className="w-full accent-primary"
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                            />
                            <div className="flex justify-between text-xs text-slate-500 mt-2">
                                <span>Gratis</span>
                                <span>Rp 50jt+</span>
                            </div>
                        </div>

                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={() => {
                                setSelectedTypes([]);
                                setSelectedAccreditation([]);
                                setPriceRange(50000000);
                                setSearchTerm('');
                                setLocationTerm('');
                            }}
                        >
                            Reset Filter
                        </Button>
                    </div>
                </aside>

                {/* Results Grid */}
                <div className="flex-1">
                    <div className="mb-6 flex justify-between items-center">
                        <p className="text-slate-600">
                            Menampilkan <span className="font-bold text-slate-900">{filteredSchools.length}</span> sekolah
                        </p>
                        <div className="flex gap-2">
                            {/* Sort dropdown could go here */}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredSchools.map((school) => (
                            <Card key={school.id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                                <div className="relative h-48 w-full">
                                    <Image
                                        src={school.imageUrl}
                                        alt={school.name}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-sm font-bold flex items-center gap-1">
                                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {school.rating}
                                    </div>
                                    <div className="absolute top-3 left-3 flex gap-2">
                                        <Badge className="bg-blue-600 hover:bg-blue-700">{school.type}</Badge>
                                        <Badge className="bg-green-600 hover:bg-green-700">Akreditasi {school.accreditation}</Badge>
                                    </div>
                                </div>
                                <CardContent className="p-5 flex-1">
                                    <Link href={`/schools/${school.id}`} className="hover:underline">
                                        <h3 className="font-bold text-lg mb-2">{school.name}</h3>
                                    </Link>
                                    <div className="flex items-center gap-1 text-slate-500 text-sm mb-4">
                                        <MapPin className="h-3 w-3" />
                                        <span>{school.location}</span>
                                    </div>
                                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                                        {school.description}
                                    </p>
                                    <div className="flex items-center gap-2 flex-wrap">
                                        {school.tags.map(tag => (
                                            <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>
                                <CardFooter className="p-5 pt-0 border-t bg-slate-50/50 mt-auto">
                                    <div className="w-full flex items-center justify-between pt-4">
                                        <div>
                                            <p className="text-xs text-slate-500">Mulai dari</p>
                                            <p className="font-bold text-primary">{school.price}</p>
                                        </div>
                                        <Link href={`/schools/${school.id}`}>
                                            <Button size="sm">Detail</Button>
                                        </Link>
                                    </div>
                                </CardFooter>
                            </Card>
                        ))}

                        {filteredSchools.length === 0 && (
                            <div className="col-span-full text-center py-20 bg-white rounded-lg border border-dashed">
                                <p className="text-lg text-slate-500">Tidak ada sekolah yang ditemukan dengan filter ini.</p>
                                <Button
                                    variant="link"
                                    onClick={() => {
                                        setSelectedTypes([]);
                                        setSelectedAccreditation([]);
                                        setPriceRange(50000000);
                                        setSearchTerm('');
                                        setLocationTerm('');
                                    }}
                                >
                                    Reset Filter
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
            <SearchContent />
        </Suspense>
    );
}
