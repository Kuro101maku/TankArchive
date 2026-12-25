import { eraLabels, tanks, type Era, type Tank } from '@/data/tanks';

export interface Filters {
  q: string;
  era: Era | null;
  country: string | null;
}

/** Русские написания латинских названий: только для поиска. */
const spellings: Record<string, string> = {
  'panzer-iv-h': 'панцер 4 pz4 т-4 t4',
  m4a3e8: 'шерман изи эйт',
  'churchill-vii': 'черчилль черчиль mk7',
  'centurion-mk3': 'центурион сентурион',
  'leopard-1a5': 'леопард',
  m1a1: 'абрамс эйбрамс',
};

const sound: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k',
  л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh',
  ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};
const shape: Record<string, string> = {
  а: 'a', в: 'b', е: 'e', к: 'k', м: 'm', н: 'h', о: 'o', р: 'p', с: 'c', т: 't', у: 'y', х: 'x',
};

const clean = (text: string) =>
  text.normalize('NFKC').toLowerCase().replace(/ё/g, 'е');
const mapped = (text: string, table: Record<string, string>) =>
  clean(text).replace(/[а-я]/g, (letter) => table[letter] ?? letter);
const compact = (text: string) => text.replace(/[^\p{L}\p{N}]+/gu, '');

const index = new Map(
  tanks.map((tank) => {
    const fields = [tank.name, tank.subtitle, tank.country, eraLabels[tank.era], ...(spellings[tank.id] ?? '').split(' ')];
    const build = (table: Record<string, string>) =>
      fields.map((field) => compact(mapped(field, table))).join('|');
    return [tank.id, [build(sound), build(shape)]] as const;
  }),
);

export function matchesQuery(tank: Tank, query: string): boolean {
  if (!compact(clean(query))) return query.trim() === '';
  const haystacks = index.get(tank.id) ?? [];
  return [sound, shape].some((table, i) => {
    const text = haystacks[i] ?? '';
    const whole = mapped(query, table);
    if (text.includes(compact(whole))) return true;
    const words = whole.split(/\s+/).map(compact).filter(Boolean);
    return words.some((word) => word.length > 1) && words.every((word) => text.includes(word));
  });
}

export const filterTanks = ({ q, era, country }: Filters) =>
  tanks.filter(
    (tank) =>
      (!era || tank.era === era) &&
      (!country || tank.country === country) &&
      matchesQuery(tank, q),
  );

export const countries = [...new Set(tanks.map((tank) => tank.country))];
export const eras = Object.keys(eraLabels) as Era[];

export function parseFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  const era = params.get('era');
  const country = params.get('country');
  return {
    q: params.get('q') ?? '',
    era: eras.find((item) => item === era) ?? null,
    country: countries.find((item) => item === country) ?? null,
  };
}

export function serializeFilters({ q, era, country }: Filters): string {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (era) params.set('era', era);
  if (country) params.set('country', country);
  return params.toString();
}

export const unitNumber = (tank: Tank) => String(tanks.indexOf(tank) + 1).padStart(2, '0');
