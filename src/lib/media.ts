export const MEDIA_BASE_URL = (
  import.meta.env.VITE_MEDIA_BASE_URL || 'https://ck-immobilier-media.pages.dev'
).replace(/\/+$/, '');

export const toMediaPath = (relPath: string): string => {
  const clean = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  const parts = clean.split('/');
  const file = parts.pop() || '';
  const dot = file.lastIndexOf('.');
  const stem = (dot >= 0 ? file.slice(0, dot) : file)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const ext = dot >= 0 ? file.slice(dot).toLowerCase() : '';
  const dir = parts.map((p) => p.toLowerCase()).join('/');
  return dir ? `/${dir}/${stem}${ext}` : `/${stem}${ext}`;
};

export const mediaUrl = (relPath: string): string => `${MEDIA_BASE_URL}${toMediaPath(relPath)}`;
