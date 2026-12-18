# Staj ve İş İlanı Panosu

ISE-201 Web Teknolojileri dönem ödevi.

- **Ad Soyad:** Sefanur Sarman
- **Site:** https://nursarman42-commits.github.io/webtek-ilan-panosu/

## Adımlar

**Adım 0 – Depo ve yayın:** GitHub'da depoyu açtım, git clone ile bilgisayarıma indirdim ve GitHub Pages'i main dalından yayına aldım.

**Adım 1 – Anlamsal iskelet:** Sayfayı header, nav, main, section ve footer öğeleriyle kurdum. Menüdeki bağlantılar id'ler sayesinde bölümlere gidiyor.

**Adım 2 – Başvuru formu:** required, type ve pattern öznitelikleriyle tarayıcının formu kendisinin denetlemesini sağladım. form.js ile sayfanın yenilenmesini engelleyip "Başvurunuz alındı." mesajını gösterdim.

**Adım 3 – Tema:** Renkleri CSS değişkenleriyle tanımladım. Ana renk, öğrenci numaramdan gelen ton değeriyle hsl() içinde üretiliyor.

**Adım 4 – Duyarlı ızgara:** repeat(auto-fit, minmax(250px, 1fr)) ile kartlar telefonda tek sütun, geniş ekranda birden fazla sütun oluyor.

**Adım 5 – Veriden ilan üretmek:** app.js'teki iki boşluğu doldurdum: yanıt başarılı değilse hata fırlatılıyor, değilse gövde JSON olarak okunuyor. ilanlar.json'a iki ilan ekledim.

**Adım 6 – Süzgeç ve arama:** Alan seçimi ve arama kutusu filter ile birlikte çalışıyor; büyük/küçük harf fark etmiyor.

**Adım 7 – Başvuracaklarım:** Kartlara listeye ekleme düğmesi koydum. Liste localStorage'da id dizisi olarak saklanıyor ve olay delegasyonuyla tek dinleyici kullanılıyor.

**Adım 8 – Modüller:** Veriyi getiren kodu veri.js modülüne taşıdım ve app.js'e import ettim.

## Yapay zekâ kullanımı

Ödevi yaparken Claude'u konuları adım adım öğrenmek ve karşılaştığım hataları (örneğin Git'in kurulu olmaması, önbellek sorunları) çözmek için kullandım. Kodun bir kısmını onun yardımıyla yazdım; her parçasının ne işe yaradığını öğrendikten sonra depoya ekledim. Deneyin kutularındaki denemeleri kendi ekranımda yaptım.