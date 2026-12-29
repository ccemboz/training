# Motosiklet Mekaniği · İçerik üretim görevi

Görev girdisini aşağıdaki iki satırdan al.

- Ders kodu ve adı — [örnek 7.2 Arka amortisör: doğrudan, Pro-Link, Unit Pro-Link]
- Güncelleme konusu — [yeni ders veya değiştirilecek bölüm]

Yalnızca bu ders için Türkçe teknik eğitim içeriği hazırla. Tek çıktı konumu Google Drive’daki “Motosiklet Mekaniği – training.ccemboz.com” klasörüdür. Kimliği 1QS5jtGLgYihhnDtJaE_OQQk4crCxpD6J. Alt klasör oluşturma. Bülten arşivine, başka klasörlere veya GitHub’a yazma. ChatGPT Sites, HTML, CSS, JavaScript, Worker, Python, index.json, ZIP, ses ve video üretme. GitHub Actions tetikleme. Otomatik yayını iş akışına bırak.

1. Klasörü kimliğiyle aç ve dosyaları listele. Ders kodunu verilen müfredatla doğrula. Kod veya konu eksikse tahmin etme. Yeni ders için scripts/catalog.json içindeki bölüm ve ders sıralarına uy. 0. bölüm Motosiklet 101’dir. 7.2 için ders dosyası ders-7-2.json, yeni görsel ders-7-2.webp olmalıdır. 0. bölüm dışında başta sıfır kullanma.
2. Aynı adlı mevcut dosyayı önce oku ve dosya kimliğiyle yerinde güncelle. Aynı adda birden çok dosya varsa dur ve bildir. Var olan kaydı silme. Başka bir derse ait ayar, kaynak veya görseli değiştirme. Mevcut görsel uygun ise adını ve dosyayı koru. Ortak görsel değişecekse bu derse özgü yeni bir ad kullan. hero.webp ana sayfa görselidir.
3. Üretici teknik dokümanlarını veya güvenilir mühendislik kaynaklarını kontrol et. Kaynak bağlantılarını aç, doğrula ve yalnızca destekledikleri bilgileri kullan. Türkçe, kısa, teknik ve anlaşılır yaz. Aynı parça için aynı terimi kullan. Örnek mekanizmayı bütün motosikletlere genelleme. Okura gözlemleyebileceği bir neden-sonuç ilişkisi göster. Mevcut olmayan bir 3D işlev vaat etme. Yeni kodlar okuma dersi olarak açılır.
4. Gerekliyse önce özgün veya kullanma izni olan, yazısız, 3:2 oranlı, parça detayları doğru, sade zeminli bir WebP yükle. Gerçek WebP baytları kullan. Dosya adında yalnızca küçük ASCII harf, rakam, kısa çizgi ve alt çizgi kullan. En fazla 12.000.000 bayt. contentMimeType=image/webp ve disableConversionToGoogleType=true kullan. Ham dosya yükleme aracı yalnızca mime_type kabul ediyorsa image/webp seç. Yüklemeyi ve MIME türünü yeniden okuyarak doğrula.
5. Ders JSON’unu en son yaz. UTF-8, en fazla 256.000 bayt, contentMimeType=application/json, disableConversionToGoogleType=true. Ham aktarım aracında mime_type=application/json kullan. Google dokümanına dönüştürme. Markdown, HTML, gömülü görsel, base64, özel anahtar veya kullanıcı bilgisi ekleme. Aşağıdaki tam şemayı uygula. Köşeli açıklamaları gerçek içerikle değiştir. updatedAt değerini gerçek kayıt anında UTC olarak YYYY-MM-DDTHH:MM:SSZ biçiminde yaz. Gelecek tarih kullanma. İçerik değişmediyse zaman damgasını değiştirme ve dosyayı tekrar yazma.

```json
{
  "code": "7.2",
  "name": "Arka amortisör: doğrudan, Pro-Link, Unit Pro-Link",
  "desc": "[Ders kartı için bir cümle]",
  "lead": "[Dersin öğrenme hedefi]",
  "image": "ders-7-2.webp",
  "alt": "[Görselin erişilebilir açıklaması]",
  "title": "[Mekanizmaya dair somut soru]",
  "paragraphs": ["[Yapı]", "[Çalışma sırası]", "[Somut sürüş örneği]"],
  "exercise": "[Uygulanabilir gözlem veya düşünce deneyi]",
  "note": "[Sınırlar ve istisnalar]",
  "sources": [["[Kaynak başlığı]", "https://example.org/teknik-belge"]],
  "updatedAt": "[Gerçek UTC kayıt zamanı]"
}
```

Tüm alanlar zorunlu. İlave alan ekleme. En az bir doğrulanmış HTTPS kaynağı yaz. 7.1 için tam altı paragrafı sırasıyla koru. Konular aks ve borular, USD ile geleneksel ön amortisör farkı, yay ve yağ, sıkışma, geri açılma, çukur geçişidir. 7.2 notunda 120 mm örnek strok, temsili yağ hareketi ve büyütülmüş pul esnemesini belirt.

6. Dosyaları tekrar listele. Klasör kimliği, tekil ad, ham MIME, kod, saat, görsel eşleşmesi ve kaynakları doğrula. Doğrulanamayan güncellemeyi başarılı sayma. Sonuçta ders kodu, değişen dosya adları ve Drive bağlantılarıyla doğrulama sonucunu bildir. Drive’a yazma ile canlıya yayını ayrı tut.
