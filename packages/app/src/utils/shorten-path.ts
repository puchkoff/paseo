/**
 * Shortens a file path by replacing the home directory prefix with ~.
 * Pass the host's home directory when known; otherwise /Users/<name> or /home/<name> is assumed.
 */
export function shortenPath(
  path: string | undefined | null,
  homeDirectory?: string | null,
): string {
  if (!path) {
    return "";
  }
  const home = homeDirectory?.replace(/\/+$/, "");
  if (home) {
    if (path === home) return "~";
    return path.startsWith(`${home}/`) ? `~${path.slice(home.length)}` : path;
  }
  // COMPAT(hostHomeDirectory): older hosts don't send homeDirectory; remove after 2027-06-21.
  return path.replace(/^\/(?:Users|home)\/[^/]+/, "~");
}
