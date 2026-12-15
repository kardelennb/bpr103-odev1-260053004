import { ortakAyarlariBaslat, sepetSayaciniGuncelle } from "./ortak.js";
import { veriOku, veriYaz } from "./depolama.js";
import { menu } from "./menuVerisi.js";
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar } from "./sepet.js";
import { kategoriButonlariniCiz, urunKartlariniCiz, sepetiCiz } from "./menuEkrani.js";

ortakAyarlariBaslat();

const kategoriAlani = document.querySelector(".kategori-butonlari");
const vejetaryenButonu = document.querySelector(".vejetaryen-butonu");
const aramaInput = document.querySelector("#urun-arama");
const ozetSatiri = document.querySelector(".ozet-satiri");
const urunIzgarasi = document.querySelector(".urun-izgarasi");
const bosSonucMesaji = document.querySelector(".bos-sonuc-mesaji");
const sepetIcerik = document.querySelector(".sepet-icerik");
const sepetUyari = document.querySelector(".sepet-uyari");
const sepetOzet = document.querySelector(".sepet-ozet");
const sepetiBosaltButonu = document.querySelector(".sepeti-bosalt-butonu");

let seciliKategori = veriOku("moonspell_kategori", "tumu");
let sadeceVejetaryen = false;
let aramaMetni = "";
let sepet = veriOku("moonspell_sepet", []);

function ekraniGuncelle() {
  kategoriButonlariniCiz(kategoriAlani, seciliKategori);

  const aranan = aramaMetni.trim().toLocaleLowerCase("tr");
  const filtrelenmis = menu.filter((urun) => {
    const kategoriUygun = seciliKategori === "tumu" || urun.kategori === seciliKategori;
    const vejetaryenUygun = !sadeceVejetaryen || urun.vejetaryen;
    const adKucuk = urun.ad.toLocaleLowerCase("tr");
    const aciklamaKucuk = urun.aciklama.toLocaleLowerCase("tr");
    const aramaUygun = aranan === "" || adKucuk.includes(aranan) || aciklamaKucuk.includes(aranan);
    return kategoriUygun && vejetaryenUygun && aramaUygun;
  });

  urunKartlariniCiz(urunIzgarasi, ozetSatiri, bosSonucMesaji, filtrelenmis);
  sepetiCiz(sepetIcerik, sepetOzet, sepet, menu);
}

function sepetiKaydetVeYenile(yeniSepet, uyariMesaji = "") {
  sepet = yeniSepet;
  veriYaz("moonspell_sepet", sepet);
  sepetUyari.textContent = uyariMesaji;
  sepetiCiz(sepetIcerik, sepetOzet, sepet, menu);
  sepetSayaciniGuncelle();
}

kategoriAlani.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".filtre-butonu");
  if (!buton) return;
  seciliKategori = buton.dataset.kategori;
  veriYaz("moonspell_kategori", seciliKategori);
  ekraniGuncelle();
});

vejetaryenButonu.addEventListener("click", () => {
  sadeceVejetaryen = !sadeceVejetaryen;
  vejetaryenButonu.classList.toggle("secili", sadeceVejetaryen);
  ekraniGuncelle();
});

aramaInput.addEventListener("input", () => {
  aramaMetni = aramaInput.value;
  ekraniGuncelle();
});

urunIzgarasi.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".sepete-ekle-butonu");
  if (!buton) return;

  const urunId = Number(buton.dataset.id);
  const mevcut = sepet.find((e) => e.id === urunId);
  if (mevcut && mevcut.adet >= 10) {
    sepetUyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
    return;
  }

  const yeniSepet = sepeteEkle(sepet, urunId);
  sepetiKaydetVeYenile(yeniSepet);
});

sepetIcerik.addEventListener("click", (olay) => {
  const buton = olay.target.closest("button");
  if (!buton) return;
  const urunId = Number(buton.dataset.id);

  if (buton.classList.contains("adet-artir")) {
    const mevcut = sepet.find((e) => e.id === urunId);
    if (mevcut && mevcut.adet >= 10) {
      sepetUyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
      return;
    }
    sepetiKaydetVeYenile(adetArtir(sepet, urunId));
  } else if (buton.classList.contains("adet-azalt")) {
    sepetiKaydetVeYenile(adetAzalt(sepet, urunId));
  } else if (buton.classList.contains("urunu-cikar")) {
    sepetiKaydetVeYenile(urunuCikar(sepet, urunId));
  }
});

sepetiBosaltButonu.addEventListener("click", () => {
  sepetiKaydetVeYenile([]);
});

ekraniGuncelle();