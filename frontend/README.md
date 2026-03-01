# AgroX Greenhouse Management - Frontend

React 18 + Vite + Tailwind CSS v4 ile geliştirilmiş sera yönetim sistemi frontend uygulaması.

## Teknolojiler

- React 18
- Vite
- Tailwind CSS v4 (@tailwindcss/vite plugin)
- React Router DOM v6
- Axios
- Recharts

## Kurulum

```bash
cd frontend
npm install
npm run dev
```

Uygulama http://localhost:5173 adresinde çalışacaktır.

## Sayfalar

- **Login** - Kullanıcı girişi
- **Dashboard** - Genel bakış, istatistikler ve grafikler
- **Seralar** - Sera yönetimi (ekleme, silme, görüntüleme)
- **Sensörler** - Sensör verileri ve grafikler
- **Hastalık Tespiti** - Bitki hastalığı tespit sistemi

## Özellikler

- JWT tabanlı authentication
- Responsive tasarım
- Koyu tema (#0a1628 arka plan)
- Sidebar navigasyon
- Gerçek zamanlı sensör verileri
- Grafik görselleştirme (Recharts)
- Drag & drop dosya yükleme
- Otomatik token yönetimi

## Backend Bağlantısı

Backend API: http://localhost:5000
AI Service: http://localhost:8000

## Renk Paleti

- Arka plan: #0a1628
- Kart arka planı: #0f2137
- Accent (yeşil): #22c55e
- İkincil (emerald): #10b981
