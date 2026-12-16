/** Preserve old shared /#/collection links after switching to clean URLs. */
export function cleanLegacyRoute(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const path = hash.slice(1);
  // Never let a hash become an external protocol-relative redirect.
  return path.startsWith('//') || path.includes('\\') ? null : path;
}
