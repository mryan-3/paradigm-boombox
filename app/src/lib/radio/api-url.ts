// The Pages build is static, so it calls the radio routes on the VPS; locally they're on the same origin.
export function apiUrl(path: string): string {
  return `${process.env.NEXT_PUBLIC_API_BASE ?? ""}${path}`;
}
