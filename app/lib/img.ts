// Build a public-folder image URL, encoding each path segment so folder names
// with spaces/commas (e.g. "Blackpool, UK") resolve correctly.
export function imgSrc(path: string): string {
  return "/" + path.split("/").map(encodeURIComponent).join("/");
}
