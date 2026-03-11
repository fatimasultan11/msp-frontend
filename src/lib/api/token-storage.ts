const ACCESS_KEY = "msp_access_token";
const REFRESH_KEY = "msp_refresh_token";
const EXPIRES_KEY = "msp_expires_at";

export const tokenStorage = {
  getAccessToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(ACCESS_KEY);
  },
  setAccessToken: (token: string) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(ACCESS_KEY, token);
  },
  getRefreshToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(REFRESH_KEY);
  },
  setRefreshToken: (token: string) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(REFRESH_KEY, token);
  },
  getExpiresAt: (): number | null => {
    if (typeof window === "undefined") return null;
    const v = localStorage.getItem(EXPIRES_KEY);
    return v ? parseInt(v, 10) : null;
  },
  setExpiresAt: (ts: number) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(EXPIRES_KEY, String(ts));
  },
  clear: () => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(EXPIRES_KEY);
  },
};
