// Local keyword search. No network calls or external dependencies.
export const SEARCH_LIMIT = 40;
export function normalize(value: unknown): string {
  return String(value ?? '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&amp;/gi, ' ')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/ +/g, ' ');
}
export interface SearchEntry { file: any; text: string; label: string; }
export function buildSearchIndex(lists: any[], isCore: boolean): SearchEntry[] {
  const entries = new Map<string, SearchEntry>();
  for(const list of lists) {
    // Mixed special lists can contain copies of restricted artwork. Search primary lists only.
    if(!list) continue;
    if(list.roles?.includes('any')) continue;
    for(const group of list.contentFile?.allImageList ?? []) {
      for(const file of group?.files ?? []) {
        if(!file) continue;
        if(!isCore && String(file.coreVisibility).toLowerCase()==='true') continue;
        const path=file.fullFileName || (file.fileName ? `assets/all-images/${group.folder}/${file.fileName}` : file.iterations?.find((i:any)=>i?.fullFileName)?.fullFileName);
        if(!path) continue;
        const key=String(path).replace(/^\//,'');
        if(entries.has(key)) continue;
        entries.set(key, {file:{...file, fullFileName:path}, label:normalize(file.summaryLabel),
          text:normalize([file.description, file.summaryLabel].join(' '))});
      }
    }
  }
  return Array.from(entries.values());
}
export function searchArtwork(index: SearchEntry[], input: string): any[] {
  const query = normalize(input);
  if (query.length < 2) return [];
  const words = query.split(' ');
  return index.map((entry, order) => {
    const tokens = new Set(entry.text.split(' '));
    if (!words.every(word => tokens.has(word))) return null;
    const phrase = ` ${query} `;
    const score = (` ${entry.label} `.includes(phrase) ? 2 : 0)
      + (` ${entry.text} `.includes(phrase) ? 1 : 0);
    return {entry, order, score};
  }).filter((match): match is NonNullable<typeof match> => match !== null)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, SEARCH_LIMIT).map(match => match.entry.file);
}
