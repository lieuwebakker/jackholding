import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

/**
 * Accent ids used by resolveModuleTabActive / MODULE_* maps
 * (packages/panadero-shared-styling/src/config/moduleChromeClasses.js).
 */
const MODULE_ACCENT_IDS = [
  'blue',
  'emerald',
  'yellow',
  'violet',
  'rose',
  'amber',
  'sky',
  'indigo',
  'teal',
  'fuchsia',
  'lime',
  'cyan',
];

/** Dynamically composed accent utilities (border / bg / text + dark:). */
function accentSafelist() {
  const out = [];
  for (const id of MODULE_ACCENT_IDS) {
    // Prefer Tailwind color name; yellow accents also use amber/yellow variants in maps
    const colors = id === 'yellow' ? ['yellow', 'amber'] : [id];
    for (const c of colors) {
      for (const shade of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]) {
        out.push(
          `border-${c}-${shade}`,
          `bg-${c}-${shade}`,
          `text-${c}-${shade}`,
          `ring-${c}-${shade}`,
          `dark:border-${c}-${shade}`,
          `dark:bg-${c}-${shade}`,
          `dark:text-${c}-${shade}`,
          `dark:ring-${c}-${shade}`,
        );
      }
      // Opacity / slash variants used in MODULE_TAB_ACTIVE / badges / checks
      for (const shade of [400, 500, 600, 700, 900]) {
        out.push(
          `border-${c}-${shade}/60`,
          `border-${c}-${shade}/70`,
          `bg-${c}-${shade}/10`,
          `bg-${c}-${shade}/20`,
          `bg-${c}-${shade}/40`,
          `dark:border-${c}-${shade}/60`,
          `dark:border-${c}-${shade}/70`,
          `dark:bg-${c}-${shade}/10`,
          `dark:bg-${c}-${shade}/20`,
          `dark:bg-${c}-${shade}/40`,
          `dark:bg-${c}-950/40`,
        );
      }
    }
  }
  return out;
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{vue,js}',
    './node_modules/panadero-roster/src/**/*.{vue,js}',
    './node_modules/panadero-roster/constants/**/*.js',
    './node_modules/panadero-shared-components/src/**/*.{vue,js}',
    './node_modules/panadero-datatable/src/**/*.{vue,js}',
    './node_modules/panadero-shared-styling/src/**/*.{js,vue}',
    './node_modules/panadero-filters/src/**/*.{vue,js}',
  ],
  safelist: [
    // Background pattern weight variants (used dynamically)
    'bg-pattern-dots-light', 'bg-pattern-dots-medium', 'bg-pattern-dots-heavy',
    'bg-pattern-dots-light-dark', 'bg-pattern-dots-medium-dark', 'bg-pattern-dots-heavy-dark',
    'bg-pattern-dots-light-sm', 'bg-pattern-dots-light-sm-dark', 'bg-pattern-dots-light-lg', 'bg-pattern-dots-light-lg-dark',
    'bg-pattern-dots-medium-sm', 'bg-pattern-dots-medium-sm-dark', 'bg-pattern-dots-medium-lg', 'bg-pattern-dots-medium-lg-dark',
    'bg-pattern-dots-heavy-sm', 'bg-pattern-dots-heavy-sm-dark', 'bg-pattern-dots-heavy-lg', 'bg-pattern-dots-heavy-lg-dark',
    'bg-pattern-grid-light', 'bg-pattern-grid-medium', 'bg-pattern-grid-heavy',
    'bg-pattern-grid-light-dark', 'bg-pattern-grid-medium-dark', 'bg-pattern-grid-heavy-dark',
    'bg-pattern-grid-light-sm', 'bg-pattern-grid-light-sm-dark', 'bg-pattern-grid-light-lg', 'bg-pattern-grid-light-lg-dark',
    'bg-pattern-grid-medium-sm', 'bg-pattern-grid-medium-sm-dark', 'bg-pattern-grid-medium-lg', 'bg-pattern-grid-medium-lg-dark',
    'bg-pattern-grid-heavy-sm', 'bg-pattern-grid-heavy-sm-dark', 'bg-pattern-grid-heavy-lg', 'bg-pattern-grid-heavy-lg-dark',
    'bg-pattern-noise-light', 'bg-pattern-noise-medium', 'bg-pattern-noise-heavy',
    'bg-tint-blue', 'bg-tint-green', 'bg-tint-warm',
    'bg-gradient-diagonal-light-str', 'bg-gradient-diagonal-medium-str', 'bg-gradient-diagonal-heavy-str',
    'bg-gradient-diagonal-light-str-dark', 'bg-gradient-diagonal-medium-str-dark', 'bg-gradient-diagonal-heavy-str-dark',
    'bg-gradient-radial-light-str', 'bg-gradient-radial-medium-str', 'bg-gradient-radial-heavy-str',
    'bg-gradient-radial-light-str-dark', 'bg-gradient-radial-medium-str-dark', 'bg-gradient-radial-heavy-str-dark',
    'bg-gradient-top-light-str', 'bg-gradient-top-medium-str', 'bg-gradient-top-heavy-str',
    'bg-gradient-top-light-str-dark', 'bg-gradient-top-medium-str-dark', 'bg-gradient-top-heavy-str-dark',
    'bg-gradient-bottom-light-str', 'bg-gradient-bottom-medium-str', 'bg-gradient-bottom-heavy-str',
    'bg-gradient-bottom-light-str-dark', 'bg-gradient-bottom-medium-str-dark', 'bg-gradient-bottom-heavy-str-dark',
    'bg-gradient-center-light-str', 'bg-gradient-center-medium-str', 'bg-gradient-center-heavy-str',
    'bg-gradient-center-light-str-dark', 'bg-gradient-center-medium-str-dark', 'bg-gradient-center-heavy-str-dark',
    // Auto-fill / auto-fit grids
    'grid-cols-auto-fill-150',
    'grid-cols-auto-fill-200',
    'grid-cols-auto-fill-250',
    'grid-cols-auto-fill-350',
    'grid-cols-auto-fill-400',
    'grid-cols-auto-fill-450',
    'grid-cols-auto-fill-500',
    'grid-cols-auto-fit-150',
    'grid-cols-auto-fit-200',
    'grid-cols-auto-fit-250',
    'grid-cols-auto-fit-300',
    'grid-cols-auto-fit-350',
    'grid-cols-auto-fit-400',
    'grid-cols-auto-fit-450',
    'grid-cols-auto-fit-500',
    // Module accent classes (resolveModuleTabActive / title / check / badge / dots)
    ...accentSafelist(),
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', ...defaultTheme.fontFamily.sans],
      },
      maxWidth: {
        '5xl': '80rem',
        '8xl': '96rem',
        '9xl': '120rem',
      },
      fontSize: {
        xxxs: ['8px', '0.8rem'],
        xxs: ['10px', '1.0rem'],
        xs: ['12px', '1.4rem'],
        sm: ['14px', '1.5rem'],
        base: ['16px', '1.75rem'],
        lg: ['18px', '2rem'],
        xl: ['20px', '2.1rem'],
        xxl: ['22px', '2.2rem'],
        xxxl: ['24px', '2.3rem'],
        header: ['36px', '3.5rem'],
        '8': ['8px', '1rem'],
        '9': ['9px', '1rem'],
        '10': ['10px', '1rem'],
        '11': ['11px', '1rem'],
        '12': ['12px', '1rem'],
        '13': ['13px', '1rem'],
        '14': ['14px', '1rem'],
        '15': ['15px', '1rem'],
        '16': ['16px', '1rem'],
        '17': ['17px', '1rem'],
        '18': ['18px', '1rem'],
        '19': ['19px', '1rem'],
        '20': ['20px', '1rem'],
        '21': ['21px', '1rem'],
        '22': ['22px', '1rem'],
        '23': ['23px', '1rem'],
        '24': ['24px', '1rem'],
      },
      colors: {
        'indigo-dark-50': '#4214cd',
        'indigo-dark-100': '#3b12b8',
        'indigo-dark-200': '#3410a4',
        'indigo-dark-300': '#2e0e8f',
        'indigo-dark-400': '#270c7b',
        'indigo-dark-500': '#210a66',
        'indigo-dark-600': '#1a0852',
        'indigo-dark-700': '#13063d',
        'indigo-dark-800': '#0f0428',
        'indigo-dark-900': '#060214',
        'indigo-light-900': '#2641cb',
        'indigo-light-800': '#3e56d1',
        'indigo-light-700': '#566bd7',
        'indigo-light-600': '#6e80dc',
        'indigo-light-500': '#8695e2',
        'indigo-light-400': '#9eaae8',
        'indigo-light-300': '#b6bfed',
        'indigo-light-200': '#ced4f3',
        'indigo-light-100': '#e6e9f9',
        'indigo-light-50': '#edeffe',
        'indigo-light-25': '#f6f7fe',
      },
      gridTemplateColumns: {
        'auto-fill-150': 'repeat(auto-fill, minmax(150px, 1fr))',
        'auto-fill-200': 'repeat(auto-fill, minmax(200px, 1fr))',
        'auto-fill-250': 'repeat(auto-fill, minmax(250px, 1fr))',
        'auto-fill-350': 'repeat(auto-fill, minmax(350px, 1fr))',
        'auto-fill-400': 'repeat(auto-fill, minmax(400px, 1fr))',
        'auto-fill-450': 'repeat(auto-fill, minmax(450px, 1fr))',
        'auto-fill-500': 'repeat(auto-fill, minmax(500px, 1fr))',
        'auto-fit-150': 'repeat(auto-fit, minmax(150px, 1fr))',
        'auto-fit-200': 'repeat(auto-fit, minmax(200px, 1fr))',
        'auto-fit-250': 'repeat(auto-fit, minmax(250px, 1fr))',
        'auto-fit-300': 'repeat(auto-fit, minmax(300px, 1fr))',
        'auto-fit-350': 'repeat(auto-fit, minmax(350px, 1fr))',
        'auto-fit-400': 'repeat(auto-fit, minmax(400px, 1fr))',
        'auto-fit-450': 'repeat(auto-fit, minmax(450px, 1fr))',
        'auto-fit-500': 'repeat(auto-fit, minmax(500px, 1fr))',
      },
    },
  },
  plugins: [forms, typography],
};
