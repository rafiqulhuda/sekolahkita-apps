# 🎓 SekolahKita Apps - EduPilih

Platform rekomendasi sekolah yang membantu siswa menemukan sekolah impian berdasarkan minat, bakat, dan lokasi.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38bdf8)

## ✨ Fitur

- 🔍 **Pencarian Sekolah** - Cari sekolah berdasarkan nama dan lokasi
- 🎯 **Filter Canggih** - Filter berdasarkan tipe, akreditasi, dan biaya
- 📊 **Rating & Review** - Lihat rating dan informasi detail sekolah
- 🏫 **Kategori Lengkap** - SMA, SMK, Universitas, dan Sekolah Internasional
- 📱 **Responsive Design** - Tampilan optimal di semua perangkat

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

```bash
# Clone repository
git clone https://github.com/rafiqulhuda/sekolahkita-apps.git

# Masuk ke directory
cd sekolahkita-apps

# Install dependencies
npm install

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 🌿 Branch Strategy

Project ini menggunakan 3 branch utama:

- **`production`** - Production-ready code, deployed to production
- **`staging`** - Testing environment before production
- **`development`** - Active development branch

### Workflow

```
development → staging → production
```

## 📁 Project Structure

```
sekolahkita_apps/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Homepage
│   │   ├── search/       # Search page
│   │   └── schools/      # School detail pages
│   ├── components/       # React components
│   │   ├── ui/           # UI components (Button, Card, etc)
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── HomeSearchForm.tsx
│   └── lib/
│       ├── data.ts       # School data
│       └── utils.ts      # Utility functions
├── public/               # Static assets
└── package.json
```

## 🛠️ Available Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🎨 Features Detail

### Homepage
- Hero section dengan search form
- Kategori sekolah (SMA, SMK, International)
- Featured schools showcase
- Cara kerja rekomendasi

### Search Page
- Real-time filtering
- Multiple filter options (type, accreditation, price)
- Responsive grid layout
- School cards dengan detail lengkap

### School Detail Page
- Informasi lengkap sekolah
- Rating dan akreditasi
- Lokasi dan kontak
- Fasilitas dan program

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Rafiqul Huda**
- GitHub: [@rafiqulhuda](https://github.com/rafiqulhuda)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Unsplash for the beautiful images
- Lucide for the icon set

---

Made with ❤️ by Rafiqul Huda
