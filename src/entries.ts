type Locale = 'zh-CN' | 'en';

export interface Entry {
  name: string;
  description: string;
  status?: string;
  links?: { label: string; url: string }[];
}

export const entries: Record<Locale, Entry[]> = {
  'zh-CN': [],
  en: [],
};
