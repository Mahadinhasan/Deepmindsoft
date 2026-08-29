/**
 * Utility functions to parse, sanitize, and convert any Google Maps input
 * (e.g. full <iframe> embed tag, normal share link, Google Maps Place URL,
 * search query, or plain address) into a working iframe embed URL and direct link.
 */

export function parseGoogleMapsEmbedUrl(input: string, fallbackAddress?: string): string {
  if (!input || typeof input !== 'string' || input.trim() === '') {
    if (fallbackAddress && fallbackAddress.trim()) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(fallbackAddress.trim())}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    }
    return 'https://maps.google.com/maps?q=Banani,+Dhaka,+Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed';
  }

  const trimmed = input.trim();

  // 1. Extract src if user pasted full <iframe ... src="..." ...> HTML embed code
  const iframeSrcMatch = trimmed.match(/<iframe\s+[^>]*src=["']([^"']+)["']/i);
  if (iframeSrcMatch && iframeSrcMatch[1]) {
    return iframeSrcMatch[1];
  }

  // 2. Already a standard Google Maps embed URL
  if (trimmed.includes('google.com/maps/embed') || (trimmed.includes('maps.google.com/maps') && trimmed.includes('output=embed'))) {
    return trimmed;
  }

  // 3. User pasted a standard Google Maps Place / Location URL
  // e.g. https://www.google.com/maps/place/Banani,+Dhaka/@23.780327,90.403103,17z/...
  if (trimmed.includes('google.com/maps') || trimmed.includes('maps.google.com')) {
    // Try to extract place name
    const placeMatch = trimmed.match(/\/maps\/place\/([^/@?]+)/);
    if (placeMatch && placeMatch[1]) {
      const placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
      return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    }

    // Try to extract coordinates @23.780327,90.403103
    const coordMatch = trimmed.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coordMatch && coordMatch[1] && coordMatch[2]) {
      return `https://maps.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    }

    // Try to extract ?q= parameter
    try {
      const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
      const q = url.searchParams.get('q') || url.searchParams.get('query');
      if (q) {
        return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
      }
    } catch {
      // ignore
    }
  }

  // 4. Short links (maps.app.goo.gl or goo.gl/maps)
  // Short links cannot be directly embedded in iframes by Google without redirection.
  // Fall back to address query embed if available
  if (trimmed.includes('goo.gl') || trimmed.includes('maps.app.goo.gl')) {
    if (fallbackAddress && fallbackAddress.trim()) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(fallbackAddress.trim())}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    }
    return `https://maps.google.com/maps?q=Banani,+Dhaka,+Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }

  // 5. If it's a URL starting with http/https
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }

  // 6. Treat as a raw address or query string (e.g. "Banani, Dhaka" or "House 24, Road 11...")
  return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function parseGoogleMapsDirectLink(input: string, fallbackAddress?: string): string {
  if (!input || typeof input !== 'string' || input.trim() === '') {
    if (fallbackAddress && fallbackAddress.trim()) {
      return `https://maps.google.com/?q=${encodeURIComponent(fallbackAddress.trim())}`;
    }
    return 'https://maps.google.com/?q=Banani,+Dhaka,+Bangladesh';
  }

  const trimmed = input.trim();

  // If iframe pasted, extract src
  const iframeSrcMatch = trimmed.match(/<iframe\s+[^>]*src=["']([^"']+)["']/i);
  const cleanInput = iframeSrcMatch && iframeSrcMatch[1] ? iframeSrcMatch[1] : trimmed;

  // If it is already a direct link or shortlink
  if (cleanInput.includes('maps.app.goo.gl') || cleanInput.includes('goo.gl/maps') || cleanInput.includes('/maps/place/')) {
    return cleanInput;
  }

  // If embed URL with q param
  if (cleanInput.includes('output=embed') || cleanInput.includes('maps.google.com/maps')) {
    try {
      const url = new URL(cleanInput.startsWith('http') ? cleanInput : `https://${cleanInput}`);
      const q = url.searchParams.get('q');
      if (q) {
        return `https://maps.google.com/?q=${encodeURIComponent(q)}`;
      }
    } catch {
      // ignore
    }
  }

  if (cleanInput.startsWith('https://www.google.com/maps/embed?pb=')) {
    return fallbackAddress && fallbackAddress.trim()
      ? `https://maps.google.com/?q=${encodeURIComponent(fallbackAddress.trim())}`
      : 'https://maps.google.com/?q=Banani,+Dhaka,+Bangladesh';
  }

  if (cleanInput.startsWith('http://') || cleanInput.startsWith('https://')) {
    return cleanInput;
  }

  return `https://maps.google.com/?q=${encodeURIComponent(cleanInput)}`;
}
