/** Join a site-local path to the configured base, preserving its slash or fragment. */
export function withBase(base: string, path = ""): string {
  const baseSegment = base.replace(/^\/+|\/+$/g, "");
  const relativePath = path.replace(/^\/+/, "");

  if (!baseSegment) return `/${relativePath}`;
  if (relativePath === baseSegment) return `/${baseSegment}/`;
  if (relativePath.startsWith(`${baseSegment}/`)) return `/${relativePath}`;

  return `/${baseSegment}/${relativePath}`;
}
