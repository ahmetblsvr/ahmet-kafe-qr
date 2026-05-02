# ☕ Ahmet Kafe - Modern QR Menü & Sipariş Sistemi

Ahmet Kafe için özel olarak geliştirilmiş; **modern**, **mobil öncelikli (mobile-first)** ve **tamamen duyarlı (responsive)** bir QR Menü ve WhatsApp Sipariş projesidir. Müşterileriniz masalarındaki QR kodu okutarak anında menüye ulaşabilir, ürünleri inceleyebilir ve saniyeler içinde WhatsApp üzerinden sipariş verebilirler.

## ✨ Öne Çıkan Özellikler

- **Modern & Premium Tasarım:** Turkuaz tonlarında ferah, şık ve animasyonlu (Glassmorphism) kullanıcı arayüzü.
- **Akıllı Sepet Sistemi:** Müşterilerin ürünleri sepete ekleyip toplam tutarı görerek WhatsApp üzerinden tek tıkla sipariş iletmesi.
- **Dinamik Kategori Gezinmesi (Scroll Spy):** Sayfa kaydırıldıkça üst menüdeki aktif kategorinin otomatik güncellenmesi.
- **Canlı Arama (Live Search):** Ürün adlarında anında arama yaparak istenen ürüne hızlıca ulaşma.
- **Gece/Gündüz Modu (Dark Mode):** Göz yormayan ve tek tıkla değiştirilebilen tema desteği.
- **WhatsApp İletişim & Konum:** Sabit WhatsApp butonu ve detaylı konum kartı (Google Maps yönlendirmeli).
- **Ürün Detay Pop-Up:** Ürünlere tıklandığında açılan büyük görsel, açıklama ve rozetleri gösteren özel modül.

## 📁 Proje Yapısı

```txt
ahmet-kafe-clean/
├── index.html         # Ana sayfa (HTML iskeleti)
├── css/
│   └── style.css      # Tüm stil ve animasyon dosyaları
├── js/
│   ├── main.js        # Sepet, ScrollSpy, Arama ve DOM etkileşimleri
│   └── menu-data.js   # Menüdeki tüm ürünlerin veri deposu (JSON benzeri dizi formatı)
└── assets/            # İmajlar, ikonlar ve slider görselleri
```

## 🛠️ Nasıl Düzenlenir?

### 1. Ürün ve Kategori Eklemek
Tüm menü verisi **`js/menu-data.js`** dosyasından çekilmektedir. HTML yazmanıza gerek kalmadan sadece bu dosyaya ekleme yaparak menüyü güncelleyebilirsiniz.

**Ürün Veri Formatı:**
```js
// [ "Ürün Adı", "Açıklaması", "Fiyat", "Rozet Metni", "Rozet Sınıfı", "Görsel Linki" ]
["Latte", "Taze çekilmiş espresso ve sıcak süt.", "90 ₺", "🔥 Popüler", "popular", "assets/latte.jpg"]
```
*(Not: Rozet istemiyorsanız ilgili alanları boş `""` bırakabilirsiniz.)*

### 2. WhatsApp Numarasını Değiştirmek
**`js/main.js`** dosyasının en üstünde yer alan sabiti güncelleyin:
```javascript
const CAFE_PHONE = "905551440526"; // Kendi numaranızı başında + olmadan yazın.
```

*(Ayrıca `index.html` içerisindeki ana sayfa "WhatsApp Sipariş" buton linkindeki numarayı ve footer üzerindeki sabit mesajlaşma butonundaki numarayı da aynı şekilde değiştirin.)*

### 3. Konum ve Adres Değiştirmek
**`index.html`** dosyasında yer alan `<section class="location-section">` bloğundaki metinleri ve "Yol Tarifi Al" butonunun (`href`) URL'sini kendi adresinize göre düzenleyin.

### 4. Renk Temasını Özelleştirmek
Tüm renkler **`css/style.css`** içerisinde CSS değişkenleri (Variables) olarak en üstte tanımlanmıştır. Sadece bu HEX kodlarını değiştirerek kafenin tüm kurumsal kimliğini güncelleyebilirsiniz.

## 🚀 Çalıştırma (Kurulum)

Hiçbir sunucu kurulumu veya paket yöneticisi (npm, yarn vb.) gerektirmez. Saf (Vanilla) JavaScript, HTML ve CSS ile yazılmıştır.
1. Projeyi bilgisayarınıza indirin veya klonlayın (`git clone`).
2. Klasör içindeki `index.html` dosyasına çift tıklayarak tarayıcınızda açıp test edebilirsiniz.
3. Canlıya almak (yayınlamak) için dosyaları doğrudan hosting panelinize (`public_html` vb.) yüklemeniz yeterlidir. Veya Vercel / Netlify / GitHub Pages kullanarak anında ücretsiz yayına alabilirsiniz.
