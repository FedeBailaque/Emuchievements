export function getDecky(): any | null {
  try {
    const d = (globalThis as any).decky ?? (window as any).decky ?? null;
    return d;
  } catch {
    return null;
  }
}
