# For Fiona - Valentine's Website 💕

Website Valentine yang dibuat dengan penuh cinta untuk Fiona. Menceritakan kisah long-distance relationship antara Indonesia 🇮🇩 dan Thailand 🇹🇭.

## 💝 Personalisasi "Why I Adore You" Section

Section ini berisi alasan-alasan kenapa kamu sayang sama Fiona. Super gampang di-edit!

### Cara Edit:

Buka file `/components/PhotoMemories.tsx` dan cari bagian:

```typescript
const reasons = [
  {
    id: 1,
    icon: Smile,
    title: "Your Laugh",
    description: "The way you laugh makes everything better, even through a screen",
    color: "from-pink-400 to-rose-400"
  },
  // ... dst
];
```

### Pilihan Icon yang Tersedia:

- `Smile` - Untuk hal-hal yang bikin senang
- `MessageCircle` - Chat/komunikasi
- `Heart` - Cinta/kasih sayang
- `Star` - Hal special
- `Moon` - Malam hari
- `Sun` - Pagi hari  
- `Music` - Musik/hobi
- `Coffee` - Kebiasaan sehari-hari
- `Sparkles` - Hal magical

Import icon lain dari `lucide-react` kalau mau!

### Tips:
- Default ada 8 cards (grid 4 kolom di desktop)
- Bisa tambah/kurangi sesuai kebutuhan
- Edit title dan description sesuka hati
- Warna gradient bisa diganti (contoh: `from-blue-400 to-cyan-400`)

## 🎵 Setup Musik (ILLSLICK - จดหมายถึงเธอ)

Untuk menambahkan lagu ILLSLICK - จดหมายถึงเธอ ke website:

### Cara 1: Menggunakan YouTube (Recommended)

1. Buka YouTube dan cari "ILLSLICK จดหมายถึงเธอ"
2. Copy URL video (contoh: `https://www.youtube.com/watch?v=abc123xyz`)
3. Ambil VIDEO ID dari URL (bagian setelah `v=`, contoh: `abc123xyz`)
4. Buka file `/components/MusicPlayer.tsx`
5. Ganti `YOUR_YOUTUBE_VIDEO_ID` dengan video ID yang kamu copy
   ```typescript
   const youtubeVideoId = "abc123xyz"; // Ganti dengan ID yang benar
   ```

### Cara 2: Menggunakan File MP3 Lokal

Jika kamu punya file MP3 lagu tersebut:

1. Upload file MP3 ke hosting (bisa pakai Google Drive, Dropbox, atau hosting lain)
2. Dapatkan direct link ke file MP3
3. Buka file `/components/MusicPlayer.tsx`
4. Ganti implementasi YouTube dengan audio player biasa
5. Tambahkan URL file MP3

## 📅 Tanggal Penting

- **Tanggal Jadian:** 5 Januari 2026
- **First Connection:** November 2025
- **First Video Call:** December 2025

Tanggal-tanggal ini bisa diubah di:
- `/components/Timeline.tsx` - untuk timeline milestones
- `/components/LoveCounter.tsx` - untuk love counter

## 🎨 Fitur Website

- ✨ **Hero Section** - Landing page dengan animasi floating particles
- 💌 **Love Letter** - Surat cinta digital yang heartfelt
- 📸 **Photo Memories** - Gallery foto dengan style polaroid
- 🗓️ **Timeline** - Perjalanan hubungan kalian
- ⏱️ **Love Counter** - Hitung mundur real-time hubungan
- 🎵 **Music Player** - Background music player yang elegant
- 💭 **Floating Quotes** - Quote romantis yang berganti-ganti

## 🎭 Mood & Style

Website ini di-design dengan mood:
- **Cheerful yet Elegant** - Ceria tapi tetap mature
- **Soft & Romantic** - Warna-warna lembut dan warm
- **Heartfelt** - Penuh dengan emosi yang tulus
- **Playful** - Animasi yang fun tapi tidak berlebihan

Perfect untuk menemani lagu ILLSLICK - จดหมายถึงเธอ yang emotional namun tetap cheerful! 🎶

## 💝 Tips Personalisasi

1. **Ganti Foto di Photo Memories** - Edit file `/config/photos.ts`
2. **Edit Love Letter** - Personalisasi isi surat di `/components/LoveLetter.tsx`
3. **Update Timeline** - Tambah milestone kalian di `/components/Timeline.tsx`
4. **Sesuaikan Quote** - Edit quote di `/components/FloatingQuote.tsx`

---

Made with endless love 💕  
Indonesia 🇮🇩 ↔ Thailand 🇹🇭