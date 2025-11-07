import 'i18next';

import { DEFAULT_NAMESPACE } from '@/i18n/constants';
import locales from '@/locales';

 
declare module 'i18next' {
  interface CustomTypeOptions {
    returnNull: false;
    defaultNS: typeof DEFAULT_NAMESPACE;
    resources: (typeof locales)['en'];
  }
}
