// Ekran görüntülerindeki renkler ve ölçüler (web sitesi mobil görünümü).
export const renk = {
  birincil: "#243F73", // orta buton, ana düğmeler
  birincilKoyu: "#0F1F3D", // başlıklar, koyu metin
  arkaplan: "#F3F7FB",
  kart: "#FFFFFF",
  kenarlik: "#E3E8EF",
  metin: "#0F1F3D",
  metinSoluk: "#7C8AA3",
  cipArkaplan: "#E8EEF8",
  vurgu: "#E8541E", // bildirim zili
  basari: "#2E9E6B",
  hata: "#D64545",
} as const;

export const bosluk = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const yaricap = { sm: 10, md: 16, lg: 24, tam: 999 } as const;

export const yazi = {
  baslik: { fontSize: 24, fontWeight: "800" as const, color: renk.metin },
  altBaslik: { fontSize: 17, fontWeight: "700" as const, color: renk.metin },
  govde: { fontSize: 15, color: renk.metin },
  soluk: { fontSize: 13, color: renk.metinSoluk },
};
