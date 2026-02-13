"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function HomeSearchForm() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [location, setLocation] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (query) params.append("q", query);
        if (location) params.append("loc", location);

        router.push(`/search?${params.toString()}`);
    };

    return (
        <form onSubmit={handleSearch} className="max-w-3xl mx-auto bg-white p-4 rounded-xl shadow-lg border flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                    placeholder="Cari nama sekolah..."
                    className="pl-10 h-12 border-gray-200"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>
            <div className="relative flex-1">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                    placeholder="Lokasi (Kota/Provinsi)"
                    className="pl-10 h-12 border-gray-200"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />
            </div>
            <Button type="submit" size="lg" className="h-12 px-8">
                Cari Sekolah
            </Button>
        </form>
    );
}
