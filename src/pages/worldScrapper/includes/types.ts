export interface WorldScrapperData {
  current_population: string;
  births_this_year: string;
  births_today: string;
  dth1s_this_year: string;
  dth1s_today: string;
  absolute_growth_year: string;
  absolute_growth: string;
  'gov_expenditures_health/today': string;
  'gov_expenditures_education/today': string;
  'gov_expenditures_military/today': string;
  'automobile_produced/this_year': string;
  'bicycle_produced/this_year': string;
  'computers_sold/this_year': string;
  'books_published/this_year': string;
  'newspapers_circulated/today': string;
  'tv/today': string;
  'cellular/today': string;
  'videogames/today': string;
  internet_users: string;
  'em/today': string;
  'blog_posts/today': string;
  'tweets/today': string;
  'google_searches/today': string;
  'forest_loss/this_year': string;
  'soil_erosion/this_year': string;
  'co2_emissions/this_year': string;
  'desert_land_formed/this_year': string;
  'tox_chem/this_year': string;
  undernourished: string;
  overweight: string;
  obese: string;
  'dth1_hunger/today': string;
  'obesity_spending/today': string;
  'spending_on_weight_loss/today': string;
  'water_consumed/this_year': string;
  'water_disax/this_year': string;
  nowater_population: string;
  'energy_used/today': string;
  'energy_nonren/today': string;
  'energy_ren/today': string;
  'solar_energy/today': string;
  'oil_consumption/today': string;
  oil_reserves: string;
  oil_days: string;
  oil_years: string;
  gas_reserves: string;
  gas_days: string;
  coal_reserves: string;
  coal_days: string;
  'dth1s_communicable_disaxs/this_year': string;
  'dth1s_flu/this_year': string;
  'dth1s_children/this_year': string;
  'ab/this_year': string;
  'dth1s_maternal/this_year': string;
  infections_hiv: string;
  'dth1s_ads/this_year': string;
  'dth1s_cancer/this_year': string;
  'dth1s_malarial/this_year': string;
  'cigarettes_smoked/today': string;
  'dth1s_cigarettes/this_year': string;
  'dth1s_alchool/this_year': string;
  'sui/this_year': string;
  'drug_spending/this_year': string;
  'dth1s_cars/this_year': string;
}

export type SocketStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

export type ScrapperErrorCode =
  | 'BROWSER_LAUNCH_FAILED'
  | 'SCRAPPER_INIT_FAILED'
  | 'NAVIGATION_FAILED'
  | 'SELECTOR_NOT_FOUND'
  | 'CALLBACK_FAILED'
  | 'SOCKET_EMIT_FAILED';

export interface ScrapperErrorPayload {
  type: 'ERROR';
  errorCode: ScrapperErrorCode;
  message: string;
  severity: 'error' | 'warning';
  source: 'gateway' | 'service' | 'usecase';
  timestamp: string;
  retryable: boolean;
  details?: Record<string, unknown>;
}

export const WORLD_SCRAPPER_KEYS = [
  'current_population',
  'births_this_year',
  'births_today',
  'dth1s_this_year',
  'dth1s_today',
  'absolute_growth_year',
  'absolute_growth',
  'gov_expenditures_health/today',
  'gov_expenditures_education/today',
  'gov_expenditures_military/today',
  'automobile_produced/this_year',
  'bicycle_produced/this_year',
  'computers_sold/this_year',
  'books_published/this_year',
  'newspapers_circulated/today',
  'tv/today',
  'cellular/today',
  'videogames/today',
  'internet_users',
  'em/today',
  'blog_posts/today',
  'tweets/today',
  'google_searches/today',
  'forest_loss/this_year',
  'soil_erosion/this_year',
  'co2_emissions/this_year',
  'desert_land_formed/this_year',
  'tox_chem/this_year',
  'undernourished',
  'overweight',
  'obese',
  'dth1_hunger/today',
  'obesity_spending/today',
  'spending_on_weight_loss/today',
  'water_consumed/this_year',
  'water_disax/this_year',
  'nowater_population',
  'energy_used/today',
  'energy_nonren/today',
  'energy_ren/today',
  'solar_energy/today',
  'oil_consumption/today',
  'oil_reserves',
  'oil_days',
  'oil_years',
  'gas_reserves',
  'gas_days',
  'coal_reserves',
  'coal_days',
  'dth1s_communicable_disaxs/this_year',
  'dth1s_flu/this_year',
  'dth1s_children/this_year',
  'ab/this_year',
  'dth1s_maternal/this_year',
  'infections_hiv',
  'dth1s_ads/this_year',
  'dth1s_cancer/this_year',
  'dth1s_malarial/this_year',
  'cigarettes_smoked/today',
  'dth1s_cigarettes/this_year',
  'dth1s_alchool/this_year',
  'sui/this_year',
  'drug_spending/this_year',
  'dth1s_cars/this_year',
] as const satisfies ReadonlyArray<keyof WorldScrapperData>;

const keySet = new Set<string>(WORLD_SCRAPPER_KEYS);

export const isWorldScrapperData = (value: unknown): value is WorldScrapperData => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const obj = value as Record<string, unknown>;

  return WORLD_SCRAPPER_KEYS.every((key) => {
    return keySet.has(key) && typeof obj[key] === 'string';
  });
};

export const isScrapperErrorPayload = (
  value: unknown,
): value is ScrapperErrorPayload => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const obj = value as Record<string, unknown>;

  return (
    obj.type === 'ERROR' &&
    typeof obj.errorCode === 'string' &&
    typeof obj.message === 'string' &&
    (obj.severity === 'error' || obj.severity === 'warning') &&
    (obj.source === 'gateway' || obj.source === 'service' || obj.source === 'usecase') &&
    typeof obj.timestamp === 'string' &&
    typeof obj.retryable === 'boolean'
  );
};
