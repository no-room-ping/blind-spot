import { useEffect, useState } from 'react';

// Draws the QR on this device from plain text. Nothing is requested from the internet.
export function useQrImage(text: string | null, enabled: boolean): string | null {
  const [image, setImage] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled || !text) { setImage(null); return; }
    let live = true;
    void import('qrcode').then(qr => qr.toString(text, {type: 'svg', errorCorrectionLevel: 'L', margin: 2})).then(svg => { if (live) setImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`); }).catch(() => { if (live) setImage(null); });
    return () => { live = false; };
  }, [enabled, text]);
  return image;
}
