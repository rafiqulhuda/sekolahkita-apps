# 🚀 Quick Start Guide - Push ke GitHub

## ⚡ Langkah Cepat

Karena token tidak memiliki permission untuk push, ikuti salah satu cara berikut:

---

## 🎯 Cara Termudah: GitHub CLI

```bash
# 1. Install GitHub CLI (jika belum)
brew install gh

# 2. Login ke GitHub
gh auth login
# Pilih: GitHub.com → HTTPS → Login with browser

# 3. Push semua branch
git checkout production
git push -u origin production

git checkout staging  
git push -u origin staging

git checkout development
git push -u origin development
```

✅ **Selesai!** Semua branch sudah di GitHub.

---

## 🔑 Cara Alternatif: Personal Access Token

### Step 1: Generate Token Baru

1. Buka: https://github.com/settings/tokens
2. Click **"Generate new token (classic)"**
3. **Centang scope**: `repo` (full control of private repositories)
4. Click **"Generate token"**
5. **Copy token** (simpan di tempat aman)

### Step 2: Push dengan Token

```bash
# Setup credential helper
git config --global credential.helper store

# Push production (akan minta username & password)
git checkout production
git push -u origin production
# Username: rafiqulhuda
# Password: [paste token yang baru dibuat]

# Push staging
git checkout staging
git push -u origin staging

# Push development
git checkout development
git push -u origin development
```

---

## 🔐 Cara Paling Aman: SSH Key

### Step 1: Generate SSH Key

```bash
# Generate key
ssh-keygen -t ed25519 -C "rafiqulhuda@example.com"
# Press Enter untuk semua prompt (gunakan default)

# Copy public key
cat ~/.ssh/id_ed25519.pub
```

### Step 2: Add ke GitHub

1. Copy output dari command di atas
2. Buka: https://github.com/settings/keys
3. Click **"New SSH key"**
4. Paste public key
5. Click **"Add SSH key"**

### Step 3: Update Remote & Push

```bash
# Update remote URL ke SSH
git remote set-url origin git@github.com:rafiqulhuda/sekolahkita-apps.git

# Push semua branch
git checkout production && git push -u origin production
git checkout staging && git push -u origin staging
git checkout development && git push -u origin development
```

---

## ✅ Verifikasi

Setelah push berhasil, check di:
https://github.com/rafiqulhuda/sekolahkita-apps

Kamu harus melihat 3 branch:
- ✅ production
- ✅ staging  
- ✅ development

---

## 🎨 Set Default Branch

1. Buka: https://github.com/rafiqulhuda/sekolahkita-apps/settings
2. Click **"Branches"** di sidebar
3. Set **`production`** sebagai default branch
4. Click **"Update"**

---

## 🆘 Troubleshooting

### "Authentication failed"
→ Token salah atau expired. Generate token baru dengan scope `repo`.

### "Permission denied (publickey)"
→ SSH key belum ditambahkan ke GitHub. Ulangi Step 2 di SSH section.

### "fatal: remote origin already exists"
→ Remote sudah ada. Skip `git remote add` dan langsung push.

---

**Pilih salah satu cara di atas dan jalankan!** 🚀
