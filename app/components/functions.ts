export function validateMediaLink(input: string): { valid: boolean; url?: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) return { valid: true }; // optional field

  const urls = trimmed.match(/https?:\/\/[^\s]+/g) || [];

  if (urls.length === 0) {
    return { valid: false, error: 'Please enter a valid URL' };
  }
  if (urls.length > 1) {
    return { valid: false, error: 'Only one media link is allowed' };
  }

  const candidate = urls[0]!; //non-null assertion

  try {
    const parsed = new URL(candidate);
    if (!/\.(jpg|jpeg|png|gif|webp|avif|svg)$/i.test(parsed.pathname)) {
      return { valid: false, error: 'The link must point to an image (jpg, png, gif, webp, avif, svg)' };
    }
    return { valid: true, url: parsed.toString() };
  } catch {
    return { valid: false, error: 'Invalid URL format' };
  }
}


