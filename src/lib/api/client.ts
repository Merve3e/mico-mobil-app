
import { API_URL } from "./config";
import { jetonYonetici } from "./jetonYonetici";

type Zarf<T> = {
  success: boolean;
  data: T | null;
  error: { message: string } | null;
};

export class ApiHatasi extends Error {
  constructor(mesaj: string, public durum: number) {
    super(mesaj);
  }
}

async function gonder(
  yol: string,
  secenekler: RequestInit,
  token: string | null
): Promise<Response> {
  const adres = `${API_URL}${yol}`;

  console.log("[Miço API] İstek adresi:", adres);

  try {
    return await fetch(adres, {
      ...secenekler,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...secenekler.headers,
      },
    });
  } catch (error) {
    console.error("[Miço API] Bağlantı hatası:", adres, error);
    throw error;
  }
}

export async function istek<T>(
  yol: string,
  secenekler: RequestInit = {},
  anonim = false
): Promise<T> {
  if (!API_URL) {
    throw new ApiHatasi("API adresi ayarlanmadı.", 0);
  }

  let token = anonim ? null : jetonYonetici.erisimOku();
  let yanit = await gonder(yol, secenekler, token);

  if (yanit.status === 401 && token) {
    token = await jetonYonetici.yenile();

    if (token) {
      yanit = await gonder(yol, secenekler, token);
    } else {
      jetonYonetici.oturumuKapat();
    }
  }

  let govde: Zarf<T> | null = null;

  try {
    govde = (await yanit.json()) as Zarf<T>;
  } catch {}

  if (!yanit.ok || !govde?.success) {
    throw new ApiHatasi(
      govde?.error?.message ?? "Beklenmeyen bir hata oluştu.",
      yanit.status
    );
  }

  return govde.data as T;
}
