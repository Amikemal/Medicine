import API from './Api';

export function resolveImageUrl(item) {
  if (!item) return null;
  const v = item.image_url || item.fileUrl || item.filepath || item.filepath;
  if (!v) return null;
  if (typeof v !== 'string') return null;
  const s = v.trim();
  if (!s) return null;
  if (s.startsWith('http') || s.startsWith('data:')) return s;
  // handle relative paths like /uploads/...
  if (s.startsWith('/')) return `${API.defaults.baseURL}${s}`;
  // fallback: assume it's already a usable URL
  return s;
}
