import { veriOku, veriYaz } from "./depolama.js";

export function ortakAyarlariBaslat() {
  console.log("BPR103 Ödev 1 | Kardelen Bayram | 260053004");

  const temaButonu = document.querySelector(".tema-butonu");
  const kayitliTema = veriOku("moonspell_tema", "acik");

  if (kayitliTema === "koyu") {
    document.body.classList.add("koyu");
    if (temaButonu) temaButonu.textContent = "Açık tema";
  } else {
    if (temaButonu) temaButonu.textContent = "Koyu tema";
  }

  if (temaButonu) {
    temaButonu.addEventListener("click", () => {
      document.body.classList.toggle("koyu");
      const koyuMu = document.body.classList.contains("koyu");
      temaButonu.textContent = koyuMu ? "Açık tema" : "Koyu tema";
      veriYaz("moonspell_tema", koyuMu ? "koyu" : "acik");
    });
  }

  const menuButonu = document.querySelector(".mobil-menu-butonu");
  const ustMenu = document.querySelector(".ust-menu");

  if (menuButonu && ustMenu) {
    menuButonu.addEventListener("click", () => {
      ustMenu.classList.toggle("acik");
    });
  }

  sepetSayaciniGuncelle();
}

export function sepetSayaciniGuncelle() {
  const sepetSayacSpan = document.querySelector(".sepet-sayaci");
  if (!sepetSayacSpan) return;

  const sepet = veriOku("moonspell_sepet", []);
  let toplamAdet = 0;
  for (let i = 0; i < sepet.length; i++) {
    toplamAdet += sepet[i].adet;
  }
  sepetSayacSpan.textContent = `(${toplamAdet})`;
}