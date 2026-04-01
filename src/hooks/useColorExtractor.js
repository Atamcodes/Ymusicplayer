import { useState, useEffect, useRef, useCallback } from 'react';
import { extractDominantColor, colorToGradient } from '../utils/colorUtils';

export default function useColorExtractor(imageUrl) {
  const [gradient, setGradient] = useState('');
  const [color, setColor] = useState({ r: 30, g: 20, b: 60 });
  const prevUrl = useRef('');

  const extract = useCallback(async (url) => {
    if (!url || url === prevUrl.current) return;
    prevUrl.current = url;

    try {
      const dominantColor = await extractDominantColor(url);
      setColor(dominantColor);
      setGradient(colorToGradient(dominantColor));
    } catch {
      setColor({ r: 30, g: 20, b: 60 });
      setGradient('');
    }
  }, []);

  useEffect(() => {
    extract(imageUrl);
  }, [imageUrl, extract]);

  return { gradient, color };
}
