# Motosiklet Mekaniği

Hedef depo [ccemboz/training](https://github.com/ccemboz/training), dal main, hedef adres [training.ccemboz.com](https://training.ccemboz.com).

[Drive veri klasörü](https://drive.google.com/drive/folders/1QS5jtGLgYihhnDtJaE_OQQk4crCxpD6J) tek içerik kaynağıdır. Servis hesabı bu klasörü salt okunur kullanır. content/ ilk eşitlenmiş kopyadır. Günlük çalışma 03.17 UTC, Türkiye saatiyle 06.17 için planlanır. main dalına push ve Actions menüsünden elle başlatma da desteklenir.

## İlk yayın

1. Paketi deponun köküne aç. .github/workflows/sync-and-deploy.yml dahil gizli dosyaları koru. Var olan bulten deposunu değiştirme.
2. [Actions secrets](https://github.com/ccemboz/training/settings/secrets/actions) bölümünde GDRIVE_FOLDER_ID değerini 1QS5jtGLgYihhnDtJaE_OQQk4crCxpD6J yap. GDRIVE_SERVICE_ACCOUNT_JSON için bulten-reader@handy-flame-518222-n9.iam.gserviceaccount.com hesabının mevcut ham JSON anahtarını güvenli yerel kopyadan gir. Anahtarı depoya, Drive veri klasörüne veya sohbete koyma.
3. [Pages](https://github.com/ccemboz/training/settings/pages) kaynağını GitHub Actions seç. main dalı iş akışının içerik güncellemelerini gönderebilmesine izin vermeli. İlk push öncesi uzak main dalı mevcutsa aşağıdaki komutları kullan. Tamamen boş depoda önce main dalını oluştur.
4. [İş akışından](https://github.com/ccemboz/training/actions/workflows/sync-and-deploy.yml) sync ve deploy adımlarının sonuçlarını doğrula. Pages ayarlarında özel alan adını training.ccemboz.com olarak kaydet. Cloudflare ccemboz.com bölgesinde yalnızca training CNAME kaydını ccemboz.github.io hedefine DNS only olarak ayarla. Kök, www, bulten, MX, DKIM, SPF veya Apple doğrulama kayıtlarını değiştirme. Sertifika hazır olunca Enforce HTTPS seç.
5. Canlı sitede index.json ve 7.1 dersini kontrol et. İçeriği değiştirmeden ikinci kez çalıştırınca yeni içerik commit’i oluşmamalı.

```sh
git add .
git commit -m "Training static site and Drive sync"
git pull --rebase -X ours origin main && git push origin main
```

## Üst bölüm standardı

Marka yazısı her sayfada aynıdır: “CCemBoz.com” metin renginde, “Training” turuncu. Tek dosyalık ders sayfaları `assets/ust.css` dosyasını kullanır. Sayfa sırasıyla `header.ust` (logo, marka, sayfa içi bağlantılar `.ust-bag` içinde), `.kirinti` (Anasayfaya dön, Ders n / 33), `p.bolum`, `h1.baslik` ve `p.giris` ile açılır. `.ust-arac` içinde tema ve Çıkış düğmeleri bulunur, `assets/ust.js` bunları çalıştırır. Açık tema renkleri de `assets/ust.css` içindedir. Çizimler ve 3D modeller iki temada da koyu zeminde kalır. Örnek: ders-7-2-arka-amortisor.html. Sekme adı “7.2 · Ders adı | CCemBoz.com Training” biçimindedir. Simge, açıklama ve paylaşım etiketleri de eklenir.

## Atölye şifresi

Şifrenin SHA-256 özeti yedi HTML dosyasındaki `accessHash` alanındadır. Şifre değişince özet hepsinde güncellenir. Eski oturumları kapatmak için `devir-giris-2` kaydının sonundaki sayı bütün HTML ve JS dosyalarında bir artırılır.

## Ders sonu standardı

Her ders sayfası “Dersi tamamla”, “Sıradaki hazır ders” ve “Müfredat” alanıyla biter. Tek dosyalık ders sayfalarında son görünür öğeden sonra şu satır eklenir, üst menüye de `#mufredat` bağlantısı konur:

```html
<div id="mufredat" data-ders="4.3"></div><script src="assets/ders-sonu.js" defer></script>
```

Bölüm ve ders adları scripts/catalog.json dosyasından index.json’a, oradan bütün derslere geçer. Yeni ders yayınlanınca listeler ve sıradaki ders bağlantıları kendiliğinden güncellenir.

## Veri ve test

[İçerik prompt’u](ICERIK-PROMPTU.md) tüm JSON alanlarını açıklar. scripts/catalog.json bölüm sınırlarıyla model yollarını tutar. Model kodları 1.1, 2.1, 6.1, 6.2 ve 7.1 için korunur. Diğer geçerli dersler ders.html?kod=7.1 örneğindeki gibi otomatik açılır. Yeni 3D mekanizmalar ayrıca depoda geliştirilir. İlerleme ve tema tarayıcıya özeldir. Önceki alan adındaki kayıtlar otomatik taşınmaz. Statik giriş ekranı gizlilik sağlamaz. Yayınlanan dosyalar herkese açıktır.

Python 3.12 ile depo kökünde çalıştır. Yerel JSON için HTTP üzerinden aç.

```sh
python scripts/sync_drive.py --offline
python -m http.server 8000 --bind 127.0.0.1
```

Drive testi için iki sırrı ortam değişkeni olarak güvenli şekilde sağla. Ardından aşağıdaki komutları çalıştır.

```sh
python -m pip install -r requirements.txt
python scripts/sync_drive.py
```

İndirme öncesi ve sonrası MD5 denetlenir. Önceki yayında olan dosya kaybolursa, beklenen ad tekrarlanırsa veya veri geçersizse iş akışı yayın yapmaz. Kasıtlı silme için hem Drive hem depo içeriklerini birlikte gözden geçir. Yalnızca geçerli ders JSON ve WebP adları okunur. index.json her çalışmada updatedAt sırasına göre yeniden üretilir. İlk aktarımda geçmiş revizyon tarihi bilinmeyen dört ders için ortak başlangıç tarihi kullanılmıştır. Ana sayfa en son kaydı başa alır. Yalnızca HTML, assets, content, index.json, CNAME ve .nojekyll yayın dizinine alınır.
