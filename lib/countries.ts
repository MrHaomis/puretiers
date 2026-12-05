/**
 * Country list for the register form's dropdown. `POPULAR_COUNTRY_CODES`
 * are pinned to the top of the list (matching the examples from the spec
 * — DE, AT, CH, US, UK), everything else follows alphabetically by name.
 */
export interface CountryOption {
  code: string; // ISO 3166-1 alpha-2
  name: string;
}

export const POPULAR_COUNTRY_CODES = ['DE', 'AT', 'CH', 'US', 'GB'];

const ALL_COUNTRIES: CountryOption[] = [
  { code: 'AD', name: 'Andorra' }, { code: 'AE', name: 'United Arab Emirates' }, { code: 'AL', name: 'Albania' },
  { code: 'AR', name: 'Argentina' }, { code: 'AT', name: 'Austria' }, { code: 'AU', name: 'Australia' },
  { code: 'BA', name: 'Bosnia and Herzegovina' }, { code: 'BE', name: 'Belgium' }, { code: 'BG', name: 'Bulgaria' },
  { code: 'BR', name: 'Brazil' }, { code: 'CA', name: 'Canada' }, { code: 'CH', name: 'Switzerland' },
  { code: 'CL', name: 'Chile' }, { code: 'CN', name: 'China' }, { code: 'CO', name: 'Colombia' },
  { code: 'CR', name: 'Costa Rica' }, { code: 'CY', name: 'Cyprus' }, { code: 'CZ', name: 'Czechia' },
  { code: 'DE', name: 'Germany' }, { code: 'DK', name: 'Denmark' }, { code: 'EE', name: 'Estonia' },
  { code: 'EG', name: 'Egypt' }, { code: 'ES', name: 'Spain' }, { code: 'FI', name: 'Finland' },
  { code: 'FR', name: 'France' }, { code: 'GB', name: 'United Kingdom' }, { code: 'GR', name: 'Greece' },
  { code: 'HR', name: 'Croatia' }, { code: 'HU', name: 'Hungary' }, { code: 'ID', name: 'Indonesia' },
  { code: 'IE', name: 'Ireland' }, { code: 'IL', name: 'Israel' }, { code: 'IN', name: 'India' },
  { code: 'IS', name: 'Iceland' }, { code: 'IT', name: 'Italy' }, { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' }, { code: 'LI', name: 'Liechtenstein' }, { code: 'LT', name: 'Lithuania' },
  { code: 'LU', name: 'Luxembourg' }, { code: 'LV', name: 'Latvia' }, { code: 'MA', name: 'Morocco' },
  { code: 'MT', name: 'Malta' }, { code: 'MX', name: 'Mexico' }, { code: 'MY', name: 'Malaysia' },
  { code: 'NL', name: 'Netherlands' }, { code: 'NO', name: 'Norway' }, { code: 'NZ', name: 'New Zealand' },
  { code: 'PE', name: 'Peru' }, { code: 'PH', name: 'Philippines' }, { code: 'PL', name: 'Poland' },
  { code: 'PT', name: 'Portugal' }, { code: 'RO', name: 'Romania' }, { code: 'RS', name: 'Serbia' },
  { code: 'RU', name: 'Russia' }, { code: 'SE', name: 'Sweden' }, { code: 'SG', name: 'Singapore' },
  { code: 'SI', name: 'Slovenia' }, { code: 'SK', name: 'Slovakia' }, { code: 'TH', name: 'Thailand' },
  { code: 'TR', name: 'Turkey' }, { code: 'TW', name: 'Taiwan' }, { code: 'UA', name: 'Ukraine' },
  { code: 'US', name: 'United States' }, { code: 'VN', name: 'Vietnam' }, { code: 'ZA', name: 'South Africa' },
];

const byCode = new Map(ALL_COUNTRIES.map((c) => [c.code, c]));

export const COUNTRY_OPTIONS: CountryOption[] = [
  ...POPULAR_COUNTRY_CODES.map((code) => byCode.get(code)!).filter(Boolean),
  ...ALL_COUNTRIES.filter((c) => !POPULAR_COUNTRY_CODES.includes(c.code)).sort((a, b) => a.name.localeCompare(b.name)),
];

export function isValidCountryCode(code: string): boolean {
  return byCode.has(code.toUpperCase());
}
