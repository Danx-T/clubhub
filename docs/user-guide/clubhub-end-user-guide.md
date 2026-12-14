# ClubHub — Kısa Son Kullanıcı Kılavuzu (Öğrenci & Kulüp Yönetimi)

| Bilgi | Detay |
| --- | --- |
| **Platform Adresi (Canlı Web)** | https://clubhub-zeta.vercel.app |
| **Desteklenen Cihazlar** | Bilgisayar ve telefon tarayıcıları (Chrome, Safari, Edge — uygulama kurulumu gerekmez) |
| **Proje & WBS** | ClubHub (`CLUBHUB-001`) — `WBS 6.1.1` (Haliç Üniversitesi SEN4100) |
| **Hazırlayan** | Devran DUMAN (`DD`) |

> **Kısa Not:** Ücretsiz bulut sunucusu 15 dakika kullanılmadığında uyku moduna geçer. İlk girişte sayfanın yanıt vermesi 20–30 saniye sürebilir; sonrasında işlemler anlık çalışır.

---

## 1. Öğrenciler İçin Kullanım Rehberi

### 1.1 Kayıt Olma ve KVKK Onayı
1. https://clubhub-zeta.vercel.app/signup adresini açın.
2. Yalnızca **Ad Soyad**, **E-posta Adresi** ve **Şifre** (en az 6 karakter) bilgilerinizi girin. *(TC Kimlik No, telefon veya adres istenmez.)*
3. **"KVKK Aydınlatma Metnini İncele"** bağlantısına tıklayarak verilerinizin Avrupa Birliği (**Supabase EU / `eu-central-1`**) sunucusunda tutulduğunu ve silme haklarınızı inceleyin, onay kutusunu işaretleyip **Kayıt Ol** butonuna basın.

### 1.2 Kulüpleri Gezme ve Başvuru
1. Üst menüden (telefonda sağ üstteki `☰` menüsünden) **Kulüpler** sayfasını açın.
2. Arama kutusuyla kulüp adı veya faaliyet alanı arayın, **Detayları İncele** ile kulüp açıklamasını görün.
3. Katılmak istediğiniz kulüpte **Kulübe Başvur** butonuna tıklayın; başvurunuz **Üyeliklerim** sayfasında `Beklemede` → `Aktif Üye` olarak takip edilir.

### 1.3 Tek Tıkla Etkinlik Kaydı ve İptal (`< 1 Dakika` — `AC3`)
1. Menüden **Etkinlikler** sayfasını açın.
2. Katılmak istediğiniz etkinliğin altındaki **Tek Tıkla Kayıt Ol** butonuna basın — katılımcı sayısı anında güncellenir.
3. Fikriniz değişirse aynı yerden veya **Kayıtlarım** sayfasından **Kaydı İptal Et** diyerek kaydınızı silebilirsiniz.

### 1.4 Aktif Anketleri Yanıtlama
1. Menüden **Anketler** sayfasını açın.
2. Her anket kartında yanıtın **🔒 Anonim Yanıt** mı yoksa **👤 Kimlikli Yanıt** mı olduğu KVKK gereği açıkça yazar.
3. **Anketi Doldur** ile yanıtınızı gönderin. Her anket öğrenci başına **yalnızca 1 kez** yanıtlanabilir; gönderim sonrası kart `✓ Yanıtlandı` olarak kilitlenir.

### 1.5 KVKK Hesap ve Kişisel Veri Silme (`AC7`)
- Dilediğiniz zaman **Hesabım** sayfasındaki **Tehlikeli Bölge** bölümünden **Hesabımı Sil** butonuna basıp onay kutusuna **`DELETE`** yazarak ad-soyad, e-posta, üyelik, etkinlik kaydı ve anket yanıtlarınızı kalıcı olarak silebilirsiniz.

---

## 2. Kulüp Yöneticileri İçin Kullanım Rehberi

*(Yönetim kurulu yetkisi SKS/Personel tarafından hesabınıza atandığında üst menüde yönetim sekmeleri otomatik görünür; yalnızca kendi kulübünüzün verilerini görür ve yönetirsiniz.)*

### 2.1 Üyelik Başvurularını Onaylama ve Üye Listesi
1. **Üye Yönetimi** sayfasında **Bekleyen Başvurular** sekmesini açın.
2. Her öğrenci için **Onayla** (katılım tarihi otomatik kaydedilir) veya **Reddet** butonuna tıklayın.
3. **Üye Listesi** sekmesinden aktif üyeleri görebilir, ayrılan bir üyeyi **Pasife Al** ile pasif duruma çekebilirsiniz.

### 2.2 Anket Oluşturma ve Yayınlama (`< 5 Dakika` — `AC2`)
1. **Anket Yönetimi** sayfasını açın; anket başlığını ve **Anonim / Kimlikli** yanıt gizliliğini seçin.
2. **+ Çoktan Seçmeli**, **+ Puanlama (1–5)** veya **+ Kısa Metin** butonlarıyla sorularınızı ekleyin.
3. **Anketi Hemen Yayınla** (veya önce **Taslak Kaydet**, sonra listeden **Yayınla**) ile anketi öğrencilere açın.
4. Listedeki **Sonuç Özeti** butonundan seçenek yüzdelerini, puan ortalamasını ve kısa metin cevaplarını anında görün. *(Anonim anketlerde öğrenci kimliği gösterilmez.)*

### 2.3 Etkinlik Ekleme ve Yoklama İşaretleme
1. **Etkinlik Yönetimi** sayfasında başlık, tarih, saat, yer ve açıklama girerek **Etkinlik Ekle** butonuna basın *(ek onay süreci gerekmez; öğrenciler anında kayıt olabilir)*.
2. Etkinlik sonrasında listeden **Yoklama Al** butonunu açın, gelen öğrencileri işaretleyip **Yoklamayı Kaydet** deyin.

### 2.4 Özet Raporlar ve Excel Uyumlu CSV İndirme
1. **Raporlar** sayfasında kulübünüzün aktif üye sayısını, etkinlik katılım oranlarını ve anket özetlerini canlı görün.
2. **Üye Listesini CSV İndir** butonuna tıklayarak Türkçe karakterleri (`ç, ğ, ı, İ, ö, ş, ü`) Microsoft Excel'de bozulmadan açılan (`UTF-8 BOM`) üye listesini bilgisayarınıza indirin.

---

## 3. SKS / Personel Kısa Özeti

- **SKS Yönetimi (`/staff/clubs`):** Yeni kulüp profili oluşturun/düzenleyin ve kayıtlı kullanıcıları kulüplere yönetim kurulu üyesi olarak atayın veya yetkilerini kaldırın.
- **Raporlar (`/reports`):** Tüm kulüplerin karşılaştırmalı genel özetini (aktif üye, etkinlik katılım oranı, anket yanıtları) inceleyin ve tek kulüp ya da tüm kulüpler için CSV dışa aktarımı alın.

---

## 4. Hızlı Sorun Giderme

| Durum | Çözüm |
| --- | --- |
| "403 — Erişim Reddedildi" uyarısı | Bulunduğunuz sayfa yalnızca Kulüp Yönetimi veya SKS/Personel rolüne açıktır (`AC5`). |
| Kayıt Ol butonu tıklanmıyor | Form altındaki zorunlu **KVKK Aydınlatma Metni** onay kutusunu işaretleyin. |
| CSV dosyasında Excel sütunları tek hücrede görünüyor | Dosya UTF-8 BOM virgül ayrımlıdır; Excel'de **Veri → Metni Sütunlara Dönüştür → Virgül** veya doğrudan çift tıkla açın — Türkçe harfler eksiksiz görünür. |
