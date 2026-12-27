export interface Smile { expiry: string; days: number; k: number[]; bid: number[]; ask: number[]; grid: number[]; models: Record<string, number[]> }
export interface Vol { ts: string; n_options: number; smiles: Smile[] }
const LIVE = 'https://meetbabariya.github.io/options-validation-lab/data.json';
let cache: Promise<Vol> | null = null;
/** Today's snapshot from the options lab; falls back to the copy bundled with the site. */
export function loadVol(): Promise<Vol> {
  cache ??= fetch(LIVE, { signal: AbortSignal.timeout(5000) })
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then((d: Vol) => { if (!d.smiles?.length || !d.smiles[0].models?.SVI) throw new Error('shape'); return d; })
    .catch(() => fetch('/data/vol.json').then((r) => r.json()));
  return cache;
}
