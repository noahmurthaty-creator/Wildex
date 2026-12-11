import { useEffect, useState } from 'react';

export interface Photo {
  thumb: string;
  full: string;
  width: number;
  height: number;
  /** Commons file name, e.g. "File:Gharial.jpg". */
  file: string | null;
  pageUrl: string;
}

export interface Attribution {
  artist: string | null;
  license: string | null;
  licenseUrl: string | null;
  fileUrl: string;
}

const photoCache = new Map<string, Promise<Photo | null>>();
const attrCache = new Map<string, Promise<Attribution | null>>();
const SS_PREFIX = 'wi-photo:';

function fromSession(key: string): Photo | null | undefined {
  try {
    const v = sessionStorage.getItem(SS_PREFIX + key);
    return v ? (JSON.parse(v) as Photo | null) : undefined;
  } catch {
    return undefined;
  }
}
function toSession(key: string, v: Photo | null) {
  try {
    sessionStorage.setItem(SS_PREFIX + key, JSON.stringify(v));
  } catch {
    /* ignore */
  }
}

export function fetchPhoto(title: string): Promise<Photo | null> {
  const cached = photoCache.get(title);
  if (cached) return cached;
  const ss = fromSession(title);
  if (ss !== undefined) {
    const p = Promise.resolve(ss);
    photoCache.set(title, p);
    return p;
  }
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`;
  const p = fetch(url, { headers: { Accept: 'application/json' } })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (!j || !j.originalimage) return null;
      const full: string = j.originalimage.source;
      const thumb: string = j.thumbnail?.source ?? full;
      // Request a mid-size rendition for cards where possible.
      const sized = thumb.replace(/\/(\d+)px-/, '/800px-');
      const fileMatch = full.match(/\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)$/) || full.match(/\/([^/]+)$/);
      const photo: Photo = {
        thumb: (j.originalimage.width ?? 0) > 800 ? sized : full,
        full,
        width: j.originalimage.width,
        height: j.originalimage.height,
        file: fileMatch ? 'File:' + decodeURIComponent(fileMatch[1]) : null,
        pageUrl: j.content_urls?.desktop?.page ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
      };
      toSession(title, photo);
      return photo;
    })
    .catch(() => null);
  photoCache.set(title, p);
  return p;
}

const strip = (html: string) => {
  const d = document.createElement('div');
  d.innerHTML = html;
  return (d.textContent || '').replace(/\s+/g, ' ').trim();
};

export function fetchAttribution(file: string): Promise<Attribution | null> {
  const cached = attrCache.get(file);
  if (cached) return cached;
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata|url&titles=' +
    encodeURIComponent(file);
  const p = fetch(url)
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      const page = j && (Object.values(j.query?.pages ?? {})[0] as any);
      const info = page?.imageinfo?.[0];
      if (!info) return null;
      const m = info.extmetadata ?? {};
      return {
        artist: m.Artist?.value ? strip(m.Artist.value) : null,
        license: m.LicenseShortName?.value ?? null,
        licenseUrl: m.LicenseUrl?.value ?? null,
        fileUrl: info.descriptionurl ?? `https://commons.wikimedia.org/wiki/${encodeURIComponent(file)}`,
      } as Attribution;
    })
    .catch(() => null);
  attrCache.set(file, p);
  return p;
}

export type LoadState<T> = { status: 'loading' } | { status: 'ready'; value: T } | { status: 'missing' };

export function usePhoto(title: string | undefined): LoadState<Photo> {
  const [state, setState] = useState<LoadState<Photo>>({ status: 'loading' });
  useEffect(() => {
    if (!title) {
      setState({ status: 'missing' });
      return;
    }
    let alive = true;
    setState({ status: 'loading' });
    fetchPhoto(title).then((p) => alive && setState(p ? { status: 'ready', value: p } : { status: 'missing' }));
    return () => {
      alive = false;
    };
  }, [title]);
  return state;
}

export function useAttribution(file: string | null | undefined): LoadState<Attribution> {
  const [state, setState] = useState<LoadState<Attribution>>({ status: 'loading' });
  useEffect(() => {
    if (!file) {
      setState({ status: 'missing' });
      return;
    }
    let alive = true;
    fetchAttribution(file).then((a) => alive && setState(a ? { status: 'ready', value: a } : { status: 'missing' }));
    return () => {
      alive = false;
    };
  }, [file]);
  return state;
}
