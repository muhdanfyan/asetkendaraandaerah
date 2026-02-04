# SIMAKA-D

**Sistem Informasi Manajemen Aset Kendaraan & Alat Daerah Kota Baubau**

Aplikasi frontend modern untuk pengelolaan aset kendaraan dan alat berat di lingkungan Pemerintah Kota Baubau.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Ant Design](https://img.shields.io/badge/Ant%20Design-6-blue?logo=antdesign)
![Vite](https://img.shields.io/badge/Vite-7-purple?logo=vite)

## ✨ Fitur Utama

- 🎨 **UI Premium** - Desain modern dengan glassmorphism dan dark mode
- 👥 **9 Role Pengguna** - Multi-role dengan permission system
- 📊 **Dashboard Real-time** - Widget berbeda per role
- 🚗 **100+ Mock Data** - Kendaraan dan alat berat
- 📱 **Responsive** - Desktop dan tablet ready
- 🔔 **Notifikasi** - Simulasi real-time notifications

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone repository
git clone <repository-url>
cd asetkendaraandaerah

# Install dependencies
npm install

# Start development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## 👤 Demo Accounts

Klik salah satu role di halaman login untuk masuk:

| Role | Deskripsi |
|------|-----------|
| **Super Admin** | Akses penuh sistem (Diskominfo) |
| **Walikota** | Dashboard eksekutif |
| **Kepala OPD** | Manajemen dan approval aset OPD |
| **Admin OPD** | Operasional harian |
| **Pemohon** | Pengajuan peminjaman |
| **Operator** | Driver/pengemudi |
| **Bendahara** | Keuangan dan anggaran |
| **Mekanik** | Pemeliharaan kendaraan |
| **Auditor** | Pengawasan dan audit |

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # StatCard, StatusBadge, EmptyState
│   └── layout/         # AppLayout, Sidebar, Header
├── config/             # Theme configuration
├── mocks/              # Mock data (100+ vehicles, 15 OPDs)
├── pages/              # Page components
│   ├── Login/
│   ├── Dashboard/
│   └── Assets/
├── routes/             # Routing configuration
├── stores/             # Zustand state management
├── styles/             # Global CSS
└── types/              # TypeScript definitions
```

## 🛠 Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **UI Library**: Ant Design 6
- **State Management**: Zustand
- **Routing**: React Router 7
- **Date**: Day.js
- **Styling**: CSS Modules + Ant Design tokens

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🎨 Theme Customization

Theme dapat dikustomisasi di `src/config/theme.ts`:

```typescript
const themeConfig = {
  token: {
    colorPrimary: '#1E3A8A',    // Government blue
    colorSuccess: '#10B981',     // Emerald green
    borderRadius: 8,
    fontFamily: 'Inter, sans-serif',
  },
};
```

## 📄 License

© 2024 Pemerintah Kota Baubau - Dinas Komunikasi dan Informatika
