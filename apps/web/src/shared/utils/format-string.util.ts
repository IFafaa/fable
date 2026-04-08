export function truncate(str: string, maxLength: number): string {
  // TODO: implement
  return str.length > maxLength ? str.substring(0, maxLength) + "..." : str;
}
