# 📚 Dokumentasi Lengkap - SekolahKita Apps

## 📋 Daftar Isi

1. [Ringkasan Project](#ringkasan-project)
2. [Struktur Branch](#struktur-branch)
3. [Proses Development](#proses-development)
4. [Cara Push ke GitHub](#cara-push-ke-github)
5. [Deployment Guide](#deployment-guide)
6. [Troubleshooting](#troubleshooting)

---

## 🎯 Ringkasan Project

**SekolahKita Apps** adalah platform web untuk membantu siswa menemukan sekolah impian berdasarkan:
- 🔍 Pencarian nama sekolah
- 📍 Lokasi (kota/provinsi)
- 🏫 Tipe sekolah (SMA, SMK, Universitas, International)
- ⭐ Akreditasi
- 💰 Estimasi biaya

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

---

## 🌿 Struktur Branch

Project ini menggunakan **3 branch utama**:

### 1. `production` 🟢
- **Purpose**: Production-ready code
- **Deployment**: Vercel Production
- **Protection**: Harus melalui Pull Request dari `staging`
- **Auto-deploy**: Ya (ke production environment)

### 2. `staging` 🟡
- **Purpose**: Pre-production testing
- **Deployment**: Vercel Preview (staging)
- **Protection**: Harus melalui Pull Request dari `development`
- **Testing**: QA dan user acceptance testing

### 3. `development` 🔵
- **Purpose**: Active development
- **Deployment**: Local atau Vercel Preview
- **Protection**: Tidak ada (developer bebas commit)
- **Default**: Branch untuk development sehari-hari

### Branch Flow

```
development → staging → production
    ↓           ↓          ↓
  Feature    Testing   Live Site
```

---

## 🔄 Proses Development

### Workflow Standard

#### 1. Mulai Feature Baru

```bash
# Pastikan di branch development
git checkout development

# Pull perubahan terbaru
git pull origin development

# Buat feature branch (optional)
git checkout -b feature/nama-fitur
```

#### 2. Development

```bash
# Jalankan dev server
npm run dev

# Buat perubahan di code
# Test di browser: http://localhost:3000
```

#### 3. Commit Changes

```bash
# Add files
git add .

# Commit dengan pesan yang jelas
git commit -m "feat: tambah fitur pencarian advanced"
```

**Commit Message Convention:**
- `feat:` - Fitur baru
- `fix:` - Bug fix
- `docs:` - Dokumentasi
- `style:` - Formatting, styling
- `refactor:` - Code refactoring
- `test:` - Testing
- `chore:` - Maintenance

#### 4. Push ke Development

```bash
# Push ke development branch
git push origin development
```

#### 5. Merge ke Staging (Testing)

```bash
# Checkout ke staging
git checkout staging

# Merge dari development
git merge development

# Push ke staging
git push origin staging
```

#### 6. Deploy ke Production

```bash
# Checkout ke production
git checkout production

# Merge dari staging (setelah testing OK)
git merge staging

# Push ke production
git push origin production
```

---

## 🚀 Cara Push ke GitHub

### Setup Pertama Kali

Karena token yang diberikan tidak memiliki permission untuk push, kamu perlu setup authentication dengan salah satu cara berikut:

#### **Opsi 1: Personal Access Token (Recommended)**

1. Generate token baru di GitHub:
   - Buka: https://github.com/settings/tokens
   - Click "Generate new token (classic)"
   - Centang scope: `repo` (full control)
   - Generate dan copy token

2. Setup git credential:
   ```bash
   # Simpan credential
   git config --global credential.helper store
   
   # Push pertama kali (akan minta username & password)
   git push -u origin production
   # Username: rafiqulhuda
   # Password: [paste token kamu]
   ```

#### **Opsi 2: SSH Key (Lebih Aman)**

1. Generate SSH key:
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. Add ke GitHub:
   - Copy public key: `cat ~/.ssh/id_ed25519.pub`
   - Buka: https://github.com/settings/keys
   - Add SSH key

3. Update remote URL:
   ```bash
   git remote set-url origin git@github.com:rafiqulhuda/sekolahkita-apps.git
   ```

#### **Opsi 3: GitHub CLI (Termudah)**

```bash
# Install GitHub CLI (jika belum)
brew install gh  # macOS

# Login
gh auth login

# Push
git push -u origin production
```

### Push Semua Branch

Setelah authentication berhasil:

```bash
# Push production
git checkout production
git push -u origin production

# Push staging
git checkout staging
git push -u origin staging

# Push development
git checkout development
git push -u origin development
```

### Set Default Branch di GitHub

1. Buka: https://github.com/rafiqulhuda/sekolahkita-apps/settings
2. Pilih "Branches" di sidebar
3. Set `production` sebagai default branch

---

## 🌐 Deployment Guide

### Deploy ke Vercel (Recommended)

#### 1. Connect Repository

1. Buka: https://vercel.com
2. Login dengan GitHub
3. Click "Add New Project"
4. Import `rafiqulhuda/sekolahkita-apps`

#### 2. Configure Deployment

**Production:**
- Branch: `production`
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`

**Staging:**
- Branch: `staging`
- Auto-deploy: Yes
- Environment: Preview

**Development:**
- Branch: `development`
- Auto-deploy: Optional

#### 3. Environment Variables

Jika ada environment variables (future):
```
NEXT_PUBLIC_API_URL=https://api.example.com
```

#### 4. Custom Domain (Optional)

- Production: `sekolahkita.com`
- Staging: `staging.sekolahkita.com`

---

## 🐛 Troubleshooting

### Push Gagal (Authentication Error)

**Problem:**
```
fatal: Authentication failed
```

**Solution:**
1. Generate token baru dengan scope `repo`
2. Gunakan GitHub CLI: `gh auth login`
3. Atau setup SSH key

### Build Error di Vercel

**Problem:**
```
Error: Cannot find module
```

**Solution:**
1. Check `package.json` dependencies
2. Run `npm install` locally
3. Commit `package-lock.json`

### Port 3000 Already in Use

**Problem:**
```
Port 3000 is already in use
```

**Solution:**
```bash
# Kill process di port 3000
lsof -ti:3000 | xargs kill -9

# Atau gunakan port lain
npm run dev -- -p 3001
```

### Image Loading Error

**Problem:**
```
Invalid src prop
```

**Solution:**
Check `next.config.ts` - pastikan domain sudah ditambahkan:
```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
    },
  ],
}
```

---

## 📞 Support

Jika ada pertanyaan atau issue:
1. Check dokumentasi ini
2. Buka issue di GitHub
3. Contact: rafiqulhuda

---

**Last Updated:** 13 Februari 2026  
**Version:** 1.0.0
