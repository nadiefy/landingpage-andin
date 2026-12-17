/**
 * Resolves a public asset path against `NEXT_PUBLIC_ASSET_URL` when configured,
 * falling back to the local root-relative path when empty.
 */
export function assetUrl(path: string): string {
  const base = (process.env.NEXT_PUBLIC_ASSET_URL ?? '').trim().replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return base ? `${base}${normalizedPath}` : normalizedPath;
}
