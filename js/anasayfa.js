import { ortakAyarlariBaslat } from "./ortak.js";
import { menu } from "./menuVerisi.js";

ortakAyarlariBaslat();

const acilisSaati = 8;
const kapanisSaati = 23;
const rozet = document.querySelector("#acik-kapali-rozeti");

if (rozet) {
  const suAnkiSaat = new Date().getHours();
  if (suAnkiSaat >= acilisSaati && suAnkiSaat < kapanisSaati) {
    rozet.textContent = "Şu an açığız";
    rozet.classList.add("rozet-acik");
  } else {
    const formatliSaat = String(acilisSaati).padStart(2, "0");
    rozet.textContent = `Şu an kapalıyız. ${formatliSaat}.00'de açılıyoruz`;
    rozet.classList.add("rozet-kapali");
  }
}

const oneriAlani = document.querySelector(".gunun-onerisi-alani");
const baskaOnerButonu = document.querySelector(".baska-oner-butonu");
let sonSecilenIndeks = -1;

function gununOnerisiniGoster() {
  if (!oneriAlani || menu.length === 0) return;

  let rastgeleIndeks = Math.floor(Math.random() * menu.length);
  while (menu.length > 1 && rastgeleIndeks === sonSecilenIndeks) {
    rastgeleIndeks = Math.floor(Math.random() * menu.length);
  }
  sonSecilenIndeks = rastgeleIndeks;

  const secilenUrun = menu[rastgeleIndeks];
  oneriAlani.textContent = "";

  const kart = document.createElement("article");
  kart.classList.add("urun-karti");

  const img = document.createElement("img");
  img.src = secilenUrun.gorsel;
  img.alt = secilenUrun.ad;

  const baslik = document.createElement("h3");
  baslik.textContent = secilenUrun.ad;

  const aciklama = document.createElement("p");
  aciklama.textContent = secilenUrun.aciklama;

  const fiyat = document.createElement("p");
  fiyat.textContent = `${secilenUrun.fiyat} TL`;

  kart.append(img, baslik, aciklama, fiyat);
  oneriAlani.append(kart);
}

if (baskaOnerButonu) {
  baskaOnerButonu.addEventListener("click", gununOnerisiniGoster);
}
gununOnerisiniGoster();

const oneCikanlarIzgara = document.querySelector(".one-cikanlar-izgara");
if (oneCikanlarIzgara) {
  const yeniUrunler = menu.filter((urun) => urun.yeni === true);

  for (let i = 0; i < yeniUrunler.length; i++) {
    const urun = yeniUrunler[i];
    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    const etiket = document.createElement("span");
    etiket.classList.add("yeni-etiketi");
    etiket.textContent = "Yeni";

    const img = document.createElement("img");
    img.src = urun.gorsel;
    img.alt = urun.ad;

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;

    const aciklama = document.createElement("p");
    aciklama.textContent = urun.aciklama;

    const fiyat = document.createElement("p");
    fiyat.textContent = `${urun.fiyat} TL`;

    kart.append(etiket, img, baslik, aciklama, fiyat);
    oneCikanlarIzgara.append(kart);
  }
}