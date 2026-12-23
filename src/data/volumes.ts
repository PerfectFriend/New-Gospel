import { CATOCALYPSE_DOSSIERS, CATOCALYPSE_UI_LOCALES } from './catocalypseLocales';
import { VOLUME_CONFIGS, type VolumeConfig } from './edition';
import { CHARACTER_DOSSIERS, UI_LOCALES, type UiLocale } from './locales';
import type { CharacterDossier, Lang, LocalizedText, VolumeId } from './types';

export interface VolumeBundle {
  config: VolumeConfig;
  uiLocales: Record<Lang, UiLocale>;
  dossiers: CharacterDossier[];
}

export const VOLUME_BUNDLES: Record<VolumeId, VolumeBundle> = {
  gospel: {
    config: VOLUME_CONFIGS.gospel,
    uiLocales: UI_LOCALES,
    dossiers: CHARACTER_DOSSIERS,
  },
  catocalypse: {
    config: VOLUME_CONFIGS.catocalypse,
    uiLocales: CATOCALYPSE_UI_LOCALES,
    dossiers: CATOCALYPSE_DOSSIERS,
  },
};

export const VOLUME_SWITCHER_LABELS: Record<VolumeId, { short: LocalizedText; sub: LocalizedText }> = {
  gospel: {
    short: {
      ru: 'Том I · Евангелие',
      en: 'Vol. I · Gospel',
      es: 'Vol. I · Evangelio',
    },
    sub: {
      ru: 'Ветхий и Новый Завет',
      en: 'Old & New Testament',
      es: 'Antiguo y Nuevo Testamento',
    },
  },
  catocalypse: {
    short: {
      ru: 'Том II · Котакалипсис',
      en: 'Vol. II · Catocalypse',
      es: 'Vol. II · Apocalipsis',
    },
    sub: {
      ru: 'Откровение Иоанна',
      en: 'Book of Revelation',
      es: 'Libro de la Revelación',
    },
  },
};
