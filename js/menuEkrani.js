import { sepetToplami } from "./sepet.js";

const kategoriEtiketleri = {
  tumu: "Tümü",
  kahve: "Kahve",
  "soguk-icecek": "Soğuk İçecek",
  tatli: "Tatlı",
  atistirmalik: "Atıştırmalık"
};

export function kategoriButonlariniCiz(kapsayici, seciliKategori) {
  kapsayici.textContent = "";
  const anahtarlar = Object.keys(kategoriEtiketleri);

  for (let i = 0; i < anahtarlar.length; i++) {
    const kod = anahtarlar[i];
    const buton = document.createElement("button");
    buton.type = "button";
    buton.classList.add("filtre-butonu");
    if (kod === seciliKategori) {
      buton.classList.add("secili");
    }
    buton.dataset.kategori = kod;
    buton.textContent = kategoriEtiketleri[kod];
    kapsayici.append(buton);
  }
}

export function urunKartlariniCiz(izgara, ozetSatiri, bosMesaj, filtrelenmisListe) {
  izgara.textContent = "";

  if (filtrelenmisListe.length === 0) {
    ozetSatiri.textContent = "0 ürün gösteriliyor";
    bosMesaj.classList.remove("gizli");
    return;
  }

  bosMesaj.classList.add("gizli");

  let enUygun = filtrelenmisListe[0];
  for (let i = 1; i < filtrelenmisListe.length; i++) {
    if (filtrelenmisListe[i].fiyat < enUygun.fiyat) {
      enUygun = filtrelenmisListe[i];
    }
  }
  ozetSatiri.textContent = `${filtrelenmisListe.length} ürün gösteriliyor • En uygun: ${enUygun.ad} (${enUygun.fiyat} TL)`;

  for (let i = 0; i < filtrelenmisListe.length; i++) {
    const urun = filtrelenmisListe[i];
    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    if (urun.yeni) {
      const yeniEtiketi = document.createElement("span");
      yeniEtiketi.classList.add("yeni-etiketi");
      yeniEtiketi.textContent = "Yeni";
      kart.append(yeniEtiketi);
    }

    const img = document.createElement("img");
    img.src = urun.gorsel;
    img.alt = urun.ad;

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;

    const aciklama = document.createElement("p");
    aciklama.textContent = urun.aciklama;

    const fiyat = document.createElement("p");
    fiyat.textContent = `${urun.fiyat} TL`;

    kart.append(img, baslik, aciklama);

    if (urun.vejetaryen) {
      const vejEtiket = document.createElement("span");
      vejEtiket.classList.add("vejetaryen-etiketi");
      vejEtiket.textContent = "Vejetaryen";
      kart.append(vejEtiket);
    }

    const ekleButon = document.createElement("button");
    ekleButon.type = "button";
    ekleButon.classList.add("buton", "birincil", "sepete-ekle-butonu");
    ekleButon.dataset.id = String(urun.id);
    ekleButon.textContent = "Sepete ekle";

    kart.append(fiyat, ekleButon);
    izgara.append(kart);
  }
}

export function sepetiCiz(sepetIcerik, sepetOzet, sepet, menuListesi) {
  sepetIcerik.textContent = "";

  if (sepet.length === 0) {
    const bosP = document.createElement("p");
    bosP.textContent = "Sepetiniz boş.";
    sepetIcerik.append(bosP);
    sepetOzet.textContent = "Toplam: 0 ürün - 0 TL";
    return;
  }

  for (let i = 0; i < sepet.length; i++) {
    const eleman = sepet[i];
    const urun = menuListesi.find((u) => u.id === eleman.id);
    if (!urun) continue;

    const satir = document.createElement("div");
    satir.classList.add("sepet-satiri");

    const bilgi = document.createElement("p");
    bilgi.textContent = `${urun.ad} - ${urun.fiyat * eleman.adet} TL`;

    const kontroller = document.createElement("div");
    kontroller.classList.add("sepet-kontroller");

    const azaltBtn = document.createElement("button");
    azaltBtn.type = "button";
    azaltBtn.classList.add("filtre-butonu", "adet-azalt");
    azaltBtn.dataset.id = String(urun.id);
    azaltBtn.textContent = "-";

    const adetSpan = document.createElement("span");
    adetSpan.textContent = ` ${eleman.adet} `;

    const artirBtn = document.createElement("button");
    artirBtn.type = "button";
    artirBtn.classList.add("filtre-butonu", "adet-artir");
    artirBtn.dataset.id = String(urun.id);
    artirBtn.textContent = "+";

    const cikarBtn = document.createElement("button");
    cikarBtn.type = "button";
    cikarBtn.classList.add("buton", "ikincil", "urunu-cikar");
    cikarBtn.dataset.id = String(urun.id);
    cikarBtn.textContent = "Çıkar";

    kontroller.append(azaltBtn, adetSpan, artirBtn, cikarBtn);
    satir.append(bilgi, kontroller);
    sepetIcerik.append(satir);
  }

  const toplam = sepetToplami(sepet, menuListesi);
  sepetOzet.textContent = `Toplam: ${toplam.adet} ürün - ${toplam.tutar} TL`;
}