export const WHATSAPP_NUMBER = "201037230660";
export const WHATSAPP_DISPLAY = "01037230660";

export const DESKTOP_DOWNLOAD_URL =
  "https://drive.google.com/file/d/1lInvJvu5-eFYW4QeS6abR-7uPAIPM2qK/view?usp=drive_link";
export const MOBILE_DOWNLOAD_URL =
  "https://drive.google.com/file/d/1sBkYIQQEPVLhRVeBc35DYodc-SkbHtFT/view?usp=drive_link";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

/**
 * Returns the WhatsApp wa.me link for Takka sales, optionally prefilled with a message.
 */
export function getWhatsAppUrl(message?: string): string {
  if (!message) {
    return `https://wa.me/${WHATSAPP_NUMBER}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Set VITE_FB_PIXEL_ID in .env (or replace YOUR_FACEBOOK_PIXEL_ID below)
const DEFAULT_FB_PIXEL_ID = "YOUR_FACEBOOK_PIXEL_ID";

/**
 * Initializes Meta (Facebook) Pixel if a Pixel ID is configured via
 * VITE_FB_PIXEL_ID or DEFAULT_FB_PIXEL_ID.
 */
export function initFacebookPixel(): void {
  if (typeof window === "undefined") return;
  const envPixelId = (import.meta.env.VITE_FB_PIXEL_ID as string | undefined)?.trim();
  const pixelId = envPixelId || DEFAULT_FB_PIXEL_ID;
  if (!pixelId || pixelId === "YOUR_FACEBOOK_PIXEL_ID") return;

  if (typeof window.fbq === "function") {
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }
}

/**
 * Fires Meta Pixel 'Contact' event whenever any WhatsApp CTA or link is clicked.
 */
export function trackWhatsAppContact(source?: string): void {
  if (typeof window === "undefined") return;
  if (typeof window.fbq === "function") {
    if (source) {
      window.fbq("track", "Contact", { content_name: source });
    } else {
      window.fbq("track", "Contact");
    }
  }
}
