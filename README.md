# 🐙 Octopus Frontend Case Study

Bu proje, bir frontend developer case çalışması kapsamında geliştirilmiş mini bir e-ticaret uygulamasıdır.

Uygulama 3 ana sayfadan oluşmaktadır:

- 🔐 Login
- 🛍️ Ürün Listesi
- 📄 Ürün Detay

Proje **Next.js 14 (App Router)**, **TypeScript** ve **Tailwind CSS** kullanılarak geliştirilmiştir.

---

## 🚀 Canlı Demo

🔗 https://octopus-tolgahan.vercel.app/

---

## 📸 Ekran Görüntüleri

| Login | Ürün Listesi | Ürün Detay |
|-------|-------------|------------|
| ![Login](public/screenshots/LoginPage.png) | ![Products](public/screenshots/ProductsPage.png) | ![Detail](public/screenshots/ProductsDetailsPage.png) |

---

## 📋 Özellikler

- 🔐 DummyJSON API ile kullanıcı girişi
- 🛡️ Middleware tabanlı route koruması
- 💾 "Beni Hatırla" seçeneğine göre localStorage / sessionStorage yönetimi
- 🛍️ Sayfa başına 9 ürün listeleme + pagination
- 🔍 400ms debounce ile gerçek zamanlı arama
- 📂 Çoklu kategori filtreleme (client-side)
- 🛒 Sepete ekleme + toast bildirimi
- 🖼️ Ürün detay sayfasında görsel galerisi
- 🎨 Renk ve özellik seçimi (UI odaklı)
- 💬 Yorum listeleme
- 📱 Responsive tasarım (mobil uyumlu)

---

## 🏗️ Teknik Kararlar

- Global state yönetimi için **React Context API** tercih edildi (harici state kütüphanesi kullanılmadı).
- DummyJSON çoklu kategori filtrelemeyi desteklemediği için tüm ürünler tek seferde çekilip client-side filtreleme uygulandı.
- Arama için harici bir kütüphane yerine custom debounce implementasyonu yazıldı.
- Route güvenliği için client-side guard yerine **Next.js Middleware** kullanıldı.
- API çağrıları merkezi bir `fetch` wrapper üzerinden yönetildi.
- UI bileşenleri yeniden kullanılabilir ve modüler şekilde tasarlandı.

---

## 🧱 Kullanılan Teknolojiler

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Context API
- DummyJSON API

---

## 📁 Proje Yapısı

```
src/
├── app/
├── components/
├── context/
├── hooks/
├── lib/
├── types/
└── middleware.ts
```

---

## 🌐 API Kullanımı

| Endpoint | Açıklama |
|----------|----------|
| POST /auth/login | Kullanıcı girişi |
| GET /products?limit=200 | Ürünleri çekme |
| GET /products/search | Arama |
| GET /products/:id | Ürün detay |
| GET /products/categories | Kategori listesi |
| GET /comments/post/:id | Yorumlar |
| POST /carts/add | Sepete ekleme |

> Not: API ürün bazlı yorum sağlamadığı için post endpoint’i kullanılmıştır.

---

## 🛠️ Kurulum

```bash
git clone https://github.com/TolgahanBulut/Octopus.git
cd Octopus
npm install
npm run dev
```

Production build:

```bash
npm run build
npm start
```

---

## 🔑 Demo Giriş Bilgileri

Kullanıcı adı: **emilys**  
Şifre: **emilyspass**

---


## 📌 Not

Tasarım 1440px desktop baz alınarak geliştirilmiştir.  
Mobil uyumluluk bonus olarak eklenmiştir.