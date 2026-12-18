// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// Adım 7: Başvuracaklarım listesi localStorage'da ilan id'lerinden oluşan bir dizi olarak saklanır.
const ANAHTAR = "basvuracaklarim";
let basvuracaklar = listeyiOku();

// localStorage'daki listeyi okur. Kayıt yoksa ya da bozuksa boş dizi döndürür.
function listeyiOku() {
  try {
    const kayitli = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayitli) ? kayitli : [];
  } catch {
    return [];
  }
}

// Listeyi metne çevirip localStorage'a yazar.
function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklar));
}

// Başlığın yanındaki sayacı günceller.
function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklar.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  // Adım 7: Listeme ekle / Listemden çıkar düğmesi
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = basvuracaklar.includes(ilan.id) ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Adım 6: Seçili alana ve aranan metne göre ilanları süzer, sonucu çizer.
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = (ilan.pozisyon + " " + ilan.firma).toLocaleLowerCase("tr");
    const aramaUyuyor = metin.includes(aranan);
    return alanUyuyor && aramaUyuyor;
  });

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// Adım 7: Olay delegasyonu. Bütün düğmeler için #ilanlar üzerinde tek bir dinleyici.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return; // tıklanan yer bir düğme değilse hiçbir şey yapma

  const id = Number(dugme.closest(".kart").dataset.id); // "2" → 2

  if (basvuracaklar.includes(id)) {
    basvuracaklar = basvuracaklar.filter((x) => x !== id); // listeden çıkar
  } else {
    basvuracaklar.push(id); // listeye ekle
  }

  listeyiKaydet();
  sayaciGuncelle();
  suz(); // kartları yeniden çiz; düğme yazıları güncellensin
});

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

sayaciGuncelle();
baslat();