export function veriOku (anahtar, varsayilanDeger) {
    try {
        const kayit = localStorage.getItem(anahtar);
        if (kayit === null) {
            return varsayilanDeger;
        }
        return JSON.parse(kayit);
    } catch (hata) {
        console.error("depolama okuma hatasu:", hata);
        return varsayilanDeger;
    }
}

export function veriYaz (anahtar, deger) {
    localStorage.setItem(anahtar, JSON.stringify(deger));
}