export function sepeteEkle(sepet, urunId) {
  const mevcutUrun = sepet.find((eleman) => eleman.id === urunId);

  if (mevcutUrun) {
    if (mevcutUrun.adet >= 10) {
      return sepet;
    }
    return sepet.map((eleman) =>
      eleman.id === urunId ? { ...eleman, adet: eleman.adet + 1 } : eleman
    );
  }

  return [...sepet, { id: urunId, adet: 1 }];
}

export function adetArtir(sepet, urunId) {
  const mevcutUrun = sepet.find((eleman) => eleman.id === urunId);
  if (!mevcutUrun || mevcutUrun.adet >= 10) {
    return sepet;
  }

  return sepet.map((eleman) =>
    eleman.id === urunId ? { ...eleman, adet: eleman.adet + 1 } : eleman
  );
}

export function adetAzalt(sepet, urunId) {
  const mevcutUrun = sepet.find((eleman) => eleman.id === urunId);
  if (!mevcutUrun) {
    return sepet;
  }

  if (mevcutUrun.adet === 1) {
    return sepet.filter((eleman) => eleman.id !== urunId);
  }

  return sepet.map((eleman) =>
    eleman.id === urunId ? { ...eleman, adet: eleman.adet - 1 } : eleman
  );
}

export function urunuCikar(sepet, urunId) {
  return sepet.filter((eleman) => eleman.id !== urunId);
}

export function sepetToplami(sepet, menuListesi) {
  let toplamAdet = 0;
  let toplamTutar = 0;

  for (let i = 0; i < sepet.length; i++) {
    const sepetElemani = sepet[i];
    const urun = menuListesi.find((u) => u.id === sepetElemani.id);
    if (urun) {
      toplamAdet += sepetElemani.adet;
      toplamTutar += urun.fiyat * sepetElemani.adet;
    }
  }

  return { adet: toplamAdet, tutar: toplamTutar };
}