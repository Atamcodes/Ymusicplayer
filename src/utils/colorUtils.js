export function extractDominantColor(imageUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 50;
      canvas.height = 50;
      ctx.drawImage(img, 0, 0, 50, 50);

      try {
        const data = ctx.getImageData(0, 0, 50, 50).data;
        const colorCounts = {};
        let maxCount = 0;
        let dominantColor = { r: 30, g: 20, b: 60 };

        for (let i = 0; i < data.length; i += 16) {
          const r = Math.round(data[i] / 32) * 32;
          const g = Math.round(data[i + 1] / 32) * 32;
          const b = Math.round(data[i + 2] / 32) * 32;

          // Skip very dark and very light colors
          const brightness = (r + g + b) / 3;
          if (brightness < 30 || brightness > 220) continue;

          const key = `${r},${g},${b}`;
          colorCounts[key] = (colorCounts[key] || 0) + 1;

          if (colorCounts[key] > maxCount) {
            maxCount = colorCounts[key];
            dominantColor = { r, g, b };
          }
        }

        resolve(dominantColor);
      } catch {
        resolve({ r: 30, g: 20, b: 60 });
      }
    };
    img.onerror = () => resolve({ r: 30, g: 20, b: 60 });
    img.src = imageUrl;
  });
}

export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function colorToGradient(color) {
  const { h, s, l } = rgbToHsl(color.r, color.g, color.b);
  return `radial-gradient(ellipse at 30% 20%, 
    hsla(${h}, ${Math.min(s + 15, 100)}%, ${Math.min(l + 5, 45)}%, 0.6) 0%, 
    hsla(${h}, ${Math.max(s - 10, 20)}%, ${Math.max(l - 15, 5)}%, 0.3) 50%, 
    hsla(${h}, ${Math.max(s - 20, 10)}%, 5%, 0) 100%)`;
}
