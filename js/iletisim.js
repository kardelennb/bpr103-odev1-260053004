import { ortakAyarlariBaslat } from "./ortak.js";
import { veriOku, veriYaz } from "./depolama.js";

ortakAyarlariBaslat();

const form = document.querySelector("#rezervasyon-formu");
const adSoyadInput = document.querySelector("#ad-soyad");
const epostaInput = document.querySelector("#eposta");
const tarihInput = document.querySelector("#tarih");
const kisiInput = document.querySelector("#kisi-sayisi");
const notInput = document.querySelector("#not");
const karakterSayaci = document.querySelector("#karakter-sayaci");
const kvkkInput = document.querySelector("#kvkk");
const hataListesi = document.querySelector("#form-hatalari");
const basariMesaji = document.querySelector("#form-basari");
const talepListesiAlani = document.querySelector("#talep-listesi");

let talepler = veriOku("moonspell_talepler", []);

function bugununTarihiMetni() {
  const bugun = new Date();
  const yil = bugun.getFullYear();
  const ay = String(bugun.getMonth() + 1).padStart(2, "0");
  const gun = String(bugun.getDate()).padStart(2, "0");
  return `${yil}-${ay}-${gun}`;
}

if (tarihInput) {
  tarihInput.min = bugununTarihiMetni();
}

function karakterSayaciniGuncelle() {
  if (!notInput || !karakterSayaci) return;
  const uzunluk = notInput.value.length;
  karakterSayaci.textContent = `${uzunluk} / 200`;
  karakterSayaci.classList.toggle("sayac-asim", uzunluk > 200);
}

if (notInput) {
  notInput.addEventListener("input", karakterSayaciniGuncelle);
  karakterSayaciniGuncelle();
}

function talepleriCiz() {
  if (!talepListesiAlani) return;
  talepListesiAlani.textContent = "";

  if (talepler.length === 0) {
    const bosP = document.createElement("p");
    bosP.textContent = "Henüz kayıtlı rezervasyon talebiniz bulunmuyor.";
    talepListesiAlani.append(bosP);
    return;
  }

  for (let i = 0; i < talepler.length; i++) {
    const talep = talepler[i];
    const kart = document.createElement("article");
    kart.classList.add("talep-karti");

    const ustBilgi = document.createElement("h3");
    ustBilgi.textContent = `${talep.adSoyad} • ${talep.tarih} (${talep.kisiSayisi} Kişi)`;

    const iletisimP = document.createElement("p");
    iletisimP.textContent = `E-posta: ${talep.eposta}`;

    kart.append(ustBilgi, iletisimP);

    if (talep.not) {
      const notP = document.createElement("p");
      notP.textContent = `Not: ${talep.not}`;
      kart.append(notP);
    }

    const iptalBtn = document.createElement("button");
    iptalBtn.type = "button";
    iptalBtn.classList.add("buton", "ikincil", "talep-iptal-butonu");
    iptalBtn.dataset.id = String(talep.id);
    iptalBtn.textContent = "İptal et";

    kart.append(iptalBtn);
    talepListesiAlani.append(kart);
  }
}

if (talepListesiAlani) {
  talepListesiAlani.addEventListener("click", (olay) => {
    const buton = olay.target.closest(".talep-iptal-butonu");
    if (!buton) return;

    const silinecekId = Number(buton.dataset.id);
    talepler = talepler.filter((t) => t.id !== silinecekId);
    veriYaz("moonspell_talepler", talepler);
    talepleriCiz();
  });
}

if (form) {
  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    hataListesi.textContent = "";
    hataListesi.classList.add("gizli");
    basariMesaji.textContent = "";
    basariMesaji.classList.add("gizli");

    const hatalar = [];
    const adSoyad = adSoyadInput.value.trim();
    const eposta = epostaInput.value.trim();
    const tarih = tarihInput.value;
    const kisiHam = kisiInput.value.trim();
    const kisiSayisi = Number(kisiHam);
    const notMetni = notInput.value.trim();

    if (adSoyad.length < 5 || !adSoyad.includes(" ")) {
      hatalar.push("Ad Soyad en az 5 karakter olmalı ve ad ile soyad arasında boşluk bulunmalıdır.");
    }

    const epostaDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!epostaDeseni.test(eposta)) {
      hatalar.push("Lütfen geçerli bir e-posta adresi giriniz.");
    }

    if (!tarih) {
      hatalar.push("Lütfen bir rezervasyon tarihi seçiniz.");
    } else if (tarih < bugununTarihiMetni()) {
      hatalar.push("Geçmiş bir tarihe rezervasyon yapılamaz.");
    }

    if (!kisiHam || !Number.isInteger(kisiSayisi) || kisiSayisi < 1 || kisiSayisi > 12) {
      hatalar.push("Kişi sayısı 1 ile 12 arasında bir tam sayı olmalıdır.");
    }

    if (notMetni.length > 200) {
      hatalar.push("Özel not alanı en fazla 200 karakter olabilir.");
    }

    if (!kvkkInput.checked) {
      hatalar.push("Devam etmek için KVKK aydınlatma metnini onaylamalısınız.");
    }

    if (hatalar.length > 0) {
      hataListesi.classList.remove("gizli");
      for (let i = 0; i < hatalar.length; i++) {
        const li = document.createElement("li");
        li.textContent = hatalar[i];
        hataListesi.append(li);
      }
      return;
    }

    const yeniTalep = {
      id: Date.now(),
      adSoyad,
      eposta,
      tarih,
      kisiSayisi,
      not: notMetni
    };

    talepler = [yeniTalep, ...talepler];
    veriYaz("moonspell_talepler", talepler);
    talepleriCiz();

    form.reset();
    karakterSayaciniGuncelle();
    basariMesaji.textContent = "Rezervasyon talebiniz başarıyla alındı ve kaydedildi.";
    basariMesaji.classList.remove("gizli");
  });
}

talepleriCiz();