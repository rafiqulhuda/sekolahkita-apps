# 🏗️ Project Architecture - SekolahKita Apps

## 📐 Arsitektur Aplikasi

### High-Level Architecture

```
┌─────────────────────────────────────────────────┐
│              User Interface (Browser)            │
└─────────────────┬───────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────┐
│         Next.js App Router (SSR/CSR)            │
│  ┌──────────────────────────────────────────┐  │
│  │  Pages (app/)                             │  │
│  │  - page.tsx (Homepage)                    │  │
│  │  - search/page.tsx (Search Results)       │  │
│  │  - schools/[id]/page.tsx (Detail)         │  │
│  └──────────────────────────────────────────┘  │
└─────────────────┬───────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────┐
│           Components Layer                       │
│  ┌──────────────────────────────────────────┐  │
│  │  UI Components (components/ui/)           │  │
│  │  - Button, Card, Input, Badge             │  │
│  │                                            │  │
│  │  Feature Components (components/)         │  │
│  │  - Navbar, Footer, HomeSearchForm         │  │
│  └──────────────────────────────────────────┘  │
└─────────────────┬───────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────┐
│              Data Layer (lib/)                   │
│  - data.ts (School data)                        │
│  - utils.ts (Helper functions)                  │
└─────────────────────────────────────────────────┘
```

---

## 📁 Struktur Folder Detail

```
sekolahkita_apps/
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout (Navbar, Footer)
│   │   ├── page.tsx                  # Homepage
│   │   │   └── Features:
│   │   │       - Hero section dengan search
│   │   │       - Kategori sekolah
│   │   │       - Featured schools
│   │   │       - How it works
│   │   │
│   │   ├── search/
│   │   │   └── page.tsx              # Search results page
│   │   │       └── Features:
│   │   │           - Search bar
│   │   │           - Filters (type, accreditation, price)
│   │   │           - School grid
│   │   │
│   │   └── schools/
│   │       └── [id]/
│   │           └── page.tsx          # School detail page
│   │               └── Features:
│   │                   - School info
│   │                   - Rating & accreditation
│   │                   - Location & contact
│   │
│   ├── components/
│   │   ├── ui/                       # Reusable UI components
│   │   │   ├── Button.tsx            # Button variants
│   │   │   ├── Card.tsx              # Card container
│   │   │   ├── Input.tsx             # Input field
│   │   │   └── Badge.tsx             # Badge/tag
│   │   │
│   │   ├── Navbar.tsx                # Navigation bar
│   │   ├── Footer.tsx                # Footer section
│   │   └── HomeSearchForm.tsx        # Homepage search form
│   │
│   └── lib/
│       ├── data.ts                   # School data & types
│       └── utils.ts                  # Utility functions
│
├── public/                           # Static assets
│
├── .gitignore                        # Git ignore rules
├── README.md                         # Project overview
├── DOCUMENTATION.md                  # Full documentation
├── PUSH_GUIDE.md                     # GitHub push guide
├── ARCHITECTURE.md                   # This file
│
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── tailwind.config.ts                # Tailwind config
└── next.config.ts                    # Next.js config
```

---

## 🔄 Data Flow

### 1. Homepage Search Flow

```
User Input (HomeSearchForm)
    ↓
State Management (useState)
    ↓
Form Submit Handler
    ↓
URL Parameters (useRouter)
    ↓
Navigate to /search?q=...&loc=...
```

### 2. Search Page Filter Flow

```
URL Parameters (useSearchParams)
    ↓
Initialize State (useState)
    ↓
Filter Logic (useMemo)
    ↓
Filtered Results
    ↓
Render School Cards
```

### 3. School Detail Flow

```
Dynamic Route [id]
    ↓
Get School Data (data.ts)
    ↓
Render School Details
```

---

## 🎨 Component Hierarchy

```
App (layout.tsx)
├── Navbar
├── Page Content
│   ├── Homepage (page.tsx)
│   │   ├── Hero Section
│   │   │   └── HomeSearchForm
│   │   │       ├── Input (search)
│   │   │       ├── Input (location)
│   │   │       └── Button
│   │   ├── Categories
│   │   │   └── Card × 3
│   │   ├── Featured Schools
│   │   │   └── Card × 4
│   │   └── How It Works
│   │
│   ├── Search Page (search/page.tsx)
│   │   ├── SearchContent (wrapped in Suspense)
│   │   │   ├── Search Bar
│   │   │   │   ├── Input (search)
│   │   │   │   ├── Input (location)
│   │   │   │   └── Button
│   │   │   ├── Sidebar Filters
│   │   │   │   ├── Type Checkboxes
│   │   │   │   ├── Accreditation Buttons
│   │   │   │   └── Price Range Slider
│   │   │   └── Results Grid
│   │   │       └── Card × N
│   │   │           ├── Image
│   │   │           ├── Badge × 2
│   │   │           ├── School Info
│   │   │           └── Button (Detail)
│   │
│   └── School Detail (schools/[id]/page.tsx)
│       ├── Hero Image
│       ├── School Info
│       ├── Facilities
│       └── Contact
│
└── Footer
```

---

## 🔧 State Management

### Client-Side State (useState)

**Search Page:**
```typescript
const [searchTerm, setSearchTerm] = useState('');
const [locationTerm, setLocationTerm] = useState('');
const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
const [selectedAccreditation, setSelectedAccreditation] = useState<string[]>([]);
const [priceRange, setPriceRange] = useState<number>(50000000);
```

**HomeSearchForm:**
```typescript
const [query, setQuery] = useState('');
const [location, setLocation] = useState('');
```

### URL State (useSearchParams)

```typescript
const searchParams = useSearchParams();
const initialQuery = searchParams.get('q') || '';
const initialLocation = searchParams.get('loc') || '';
```

### Computed State (useMemo)

```typescript
const filteredSchools = useMemo(() => {
  return schools.filter(school => {
    // Filter logic
  });
}, [searchTerm, locationTerm, selectedTypes, selectedAccreditation, priceRange]);
```

---

## 🎯 Key Features Implementation

### 1. Search Functionality

**Location:** `src/components/HomeSearchForm.tsx`

```typescript
const handleSearch = (e: React.FormEvent) => {
  e.preventDefault();
  const params = new URLSearchParams();
  if (query) params.append("q", query);
  if (location) params.append("loc", location);
  router.push(`/search?${params.toString()}`);
};
```

### 2. Real-time Filtering

**Location:** `src/app/search/page.tsx`

```typescript
const filteredSchools = useMemo(() => {
  return schools.filter(school => {
    const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = school.location.toLowerCase().includes(locationTerm.toLowerCase());
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(school.type);
    const matchesAccreditation = selectedAccreditation.length === 0 || selectedAccreditation.includes(school.accreditation);
    const matchesPrice = school.priceValue <= priceRange;
    
    return matchesSearch && matchesLocation && matchesType && matchesAccreditation && matchesPrice;
  });
}, [searchTerm, locationTerm, selectedTypes, selectedAccreditation, priceRange]);
```

### 3. Suspense Boundary

**Location:** `src/app/search/page.tsx`

```typescript
export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
```

**Reason:** `useSearchParams()` requires Suspense boundary for SSR compatibility.

---

## 🚀 Performance Optimizations

### 1. Image Optimization

```typescript
import Image from "next/image";

<Image
  src={school.imageUrl}
  alt={school.name}
  fill
  className="object-cover"
/>
```

**Benefits:**
- Automatic lazy loading
- Responsive images
- WebP conversion
- Blur placeholder

### 2. Memoization

```typescript
const filteredSchools = useMemo(() => {
  // Expensive filtering logic
}, [dependencies]);
```

**Benefits:**
- Prevents unnecessary re-computation
- Improves filter performance

### 3. Code Splitting

Next.js automatically code-splits by route:
- `/` → `page.tsx` bundle
- `/search` → `search/page.tsx` bundle
- `/schools/[id]` → `schools/[id]/page.tsx` bundle

---

## 🔐 Security Considerations

### 1. Input Sanitization

```typescript
const matchesSearch = school.name
  .toLowerCase()
  .includes(searchTerm.toLowerCase());
```

### 2. Type Safety

```typescript
interface School {
  id: string;
  name: string;
  type: 'SMA' | 'SMK' | 'University' | 'International';
  // ...
}
```

### 3. Environment Variables

```typescript
// next.config.ts
const nextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
};
```

---

## 📊 Future Enhancements

### Phase 2 (Planned)

1. **Backend Integration**
   - API untuk data sekolah
   - Database (PostgreSQL/MongoDB)
   - Authentication (NextAuth.js)

2. **Advanced Features**
   - User accounts
   - Saved schools
   - Reviews & ratings
   - Comparison tool

3. **Performance**
   - Redis caching
   - CDN untuk images
   - Server-side filtering

4. **Analytics**
   - Google Analytics
   - User behavior tracking
   - Search analytics

---

**Version:** 1.0.0  
**Last Updated:** 13 Februari 2026
