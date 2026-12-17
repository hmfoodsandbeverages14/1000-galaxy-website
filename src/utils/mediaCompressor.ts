export interface CompressedImageResult {
  dataUrl: string;
  format: string;
  sizeBytes: number;
  originalSizeBytes: number;
  compressed: boolean;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export async function compressImageFile(
  file: File,
  maxWidth = 1440,
  quality = 0.84
): Promise<CompressedImageResult> {
  const originalSizeBytes = file.size;

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('Failed to read image'));
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(file);
  });

  // Skip canvas recompression for SVGs
  if (file.type === 'image/svg+xml') {
    return {
      dataUrl: rawDataUrl,
      format: 'image/svg+xml',
      sizeBytes: originalSizeBytes,
      originalSizeBytes,
      compressed: false,
    };
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const targetW = Math.max(1, Math.round(img.width * scale));
      const targetH = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve({
          dataUrl: rawDataUrl,
          format: file.type || 'image/jpeg',
          sizeBytes: originalSizeBytes,
          originalSizeBytes,
          compressed: false,
        });
        return;
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);

      let outUrl = canvas.toDataURL('image/webp', quality);
      let outFormat = 'image/webp';
      if (!outUrl.startsWith('data:image/webp')) {
        outUrl = canvas.toDataURL('image/jpeg', quality);
        outFormat = 'image/jpeg';
      }

      const base64Part = outUrl.split(',')[1] || '';
      const approxBytes = Math.round((base64Part.length * 3) / 4);

      if (approxBytes >= originalSizeBytes && scale === 1) {
        resolve({
          dataUrl: rawDataUrl,
          format: file.type || outFormat,
          sizeBytes: originalSizeBytes,
          originalSizeBytes,
          compressed: false,
        });
        return;
      }

      resolve({
        dataUrl: outUrl,
        format: outFormat,
        sizeBytes: approxBytes,
        originalSizeBytes,
        compressed: true,
      });
    };
    img.onerror = () => {
      resolve({
        dataUrl: rawDataUrl,
        format: file.type || 'image/jpeg',
        sizeBytes: originalSizeBytes,
        originalSizeBytes,
        compressed: false,
      });
    };
    img.src = rawDataUrl;
  });
}
