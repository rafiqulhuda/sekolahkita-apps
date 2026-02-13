export interface School {
  id: string;
  name: string;
  type: 'SMA' | 'SMK' | 'University' | 'International';
  location: string;
  rating: number; // 0-5
  accreditation: 'A' | 'B' | 'C' | 'Unggul';
  price: string; // e.g., "Gratis" or "Rp 15.000.000 /smt"
  priceValue: number; // for filtering, 0 for Gratis
  imageUrl: string;
  tags: string[];
  description: string;
}

export const schools: School[] = [
  {
    id: '1',
    name: 'SMA Negeri 8 Jakarta',
    type: 'SMA',
    location: 'Tebet, Jakarta Selatan',
    rating: 4.9,
    accreditation: 'A',
    price: 'Gratis',
    priceValue: 0,
    imageUrl: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2938&auto=format&fit=crop',
    tags: ['Favorit', 'Negeri'],
    description: 'Sekolah menengah atas negeri unggulan dengan fokus pada prestasi akademik dan ekstrakurikuler.',
  },
  {
    id: '2',
    name: 'SMK Telkom Malang',
    type: 'SMK',
    location: 'Sawojajar, Malang',
    rating: 4.8,
    accreditation: 'A',
    price: 'Rp 1.500.000 /bln',
    priceValue: 1500000,
    imageUrl: 'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2944&auto=format&fit=crop',
    tags: ['Teknologi', 'Swasta'],
    description: 'SMK berbasis teknologi informasi yang mencetak lulusan siap kerja di industri digital.',
  },
  {
    id: '3',
    name: 'British School Jakarta',
    type: 'International',
    location: 'Bintaro, Tangerang',
    rating: 5.0,
    accreditation: 'Unggul',
    price: 'Rp 50.000.000 /smt',
    priceValue: 50000000,
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=2600&auto=format&fit=crop',
    tags: ['International', 'IB Curriculum'],
    description: 'Sekolah internasional dengan fasilitas kelas dunia dan kurikulum International Baccalaureate (IB).',
  },
  {
    id: '4',
    name: 'Universitas Indonesia',
    type: 'University',
    location: 'Depok, Jawa Barat',
    rating: 4.9,
    accreditation: 'Unggul',
    price: 'Rp 15.000.000 /smt',
    priceValue: 15000000,
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2886&auto=format&fit=crop',
    tags: ['PTN', 'Riset'],
    description: 'Universitas terkemuka di Indonesia yang menawarkan berbagai program studi sarjana dan pascasarjana.',
  },
  {
    id: '5',
    name: 'SMA Labschool Kebayoran',
    type: 'SMA',
    location: 'Kebayoran Baru, Jakarta Selatan',
    rating: 4.7,
    accreditation: 'A',
    price: 'Rp 3.500.000 /bln',
    priceValue: 3500000,
    imageUrl: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?q=80&w=2600&auto=format&fit=crop',
    tags: ['Swasta', 'Leadership'],
    description: 'Sekolah swasta yang menekankan pengembangan karakter dan kepemimpinan siswa.',
  },
  {
    id: '6',
    name: 'Institut Teknologi Bandung',
    type: 'University',
    location: 'Bandung, Jawa Barat',
    rating: 4.9,
    accreditation: 'Unggul',
    price: 'Rp 12.500.000 /smt',
    priceValue: 12500000,
    imageUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=2874&auto=format&fit=crop',
    tags: ['PTN', 'Teknologi'],
    description: 'Institut teknologi tertua di Indonesia, pusat unggulan pendidikan sains, teknologi, dan seni.',
  },
  {
    id: '7',
    name: 'Binus School Simprug',
    type: 'International',
    location: 'Kebayoran Lama, Jakarta Selatan',
    rating: 4.8,
    accreditation: 'Unggul',
    price: 'Rp 45.000.000 /smt',
    priceValue: 45000000,
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-37559cc792f9?q=80&w=2940&auto=format&fit=crop',
    tags: ['International', 'IB Curriculum'],
    description: 'Sekolah internasional dengan komunitas belajar yang dinamis dan berorientasi masa depan.',
  },
  {
    id: '8',
    name: 'SMK Negeri 1 Surabaya',
    type: 'SMK',
    location: 'Wonokromo, Surabaya',
    rating: 4.6,
    accreditation: 'A',
    price: 'Gratis',
    priceValue: 0,
    imageUrl: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=2940&auto=format&fit=crop',
    tags: ['Negeri', 'Bisnis'],
    description: 'SMK favorit di Surabaya dengan spesialisasi bidang bisnis dan manajemen.',
  },
];
