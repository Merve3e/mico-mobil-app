import { useCallback, useEffect, useState } from "react";

type Durum<T> = { veri: T | null; yukleniyor: boolean; hata: string | null };

// Küçük veri çekme kancası: yükleniyor / hata / veri durumlarını yönetir, yenile() ile tekrar dener.
export function useVeri<T>(getir: () => Promise<T>) {
  const [durum, setDurum] = useState<Durum<T>>({ veri: null, yukleniyor: true, hata: null });

  const yenile = useCallback(() => {
    setDurum((d) => ({ ...d, yukleniyor: true, hata: null }));
    getir()
      .then((veri) => setDurum({ veri, yukleniyor: false, hata: null }))
      .catch((e: unknown) =>
        setDurum({ veri: null, yukleniyor: false, hata: e instanceof Error ? e.message : "Bağlantı hatası." }),
      );
  }, [getir]);

  useEffect(yenile, [yenile]);
  return { ...durum, yenile };
}
