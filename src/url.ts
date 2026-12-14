// Сайт /bodol/ дэд замд байрлах тул бүх дотоод холбоосыг үүгээр үүсгэнэ.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  return BASE + (path.startsWith('/') ? path : '/' + path);
}

export function stripBase(pathname: string): string {
  return pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
}
