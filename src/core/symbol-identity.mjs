/** Fixed, pure page helper. Never infer identity by stripping a feed suffix:
 * a delayed label must also be advertised by this very main series' metadata.
 * Requested identities remain exact, exchange-qualified strings.
 */
export function symbolIdentity(label, info, requested = label) {
  const resolved = info?.pro_name ?? info?.full_name ?? info?.name ?? null;
  if (typeof label !== 'string' || !label || typeof resolved !== 'string' || !resolved) return false;
  if (requested !== label && requested !== resolved) return false;
  if (label === resolved) return true;
  if (info?.full_name !== label || info?.pro_name !== resolved) return false;
  const visible = label.split(':'), canonical = resolved.split(':');
  if (visible.length !== 2 || canonical.length !== 2 || !canonical[0] || !canonical[1] || visible[1] !== canonical[1]) return false;
  return visible[0] === canonical[0] + '_DL' || visible[0] === canonical[0] + '_DLY';
}
