/**
 * Status / filter pill classes for DataTableBody.
 * Aligns with host DynamicTable Badges colour keys via statusMapping.
 */

const COLOR_BADGE = Object.freeze({
  blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 ring-1 ring-inset ring-blue-600/20 dark:ring-blue-400/20',
  red: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 ring-1 ring-inset ring-red-600/20 dark:ring-red-400/20',
  green: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-600/20 dark:ring-green-400/20',
  yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 ring-1 ring-inset ring-yellow-600/20 dark:ring-yellow-400/20',
  indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-indigo-600/20 dark:ring-indigo-400/20',
  purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 ring-1 ring-inset ring-purple-600/20 dark:ring-purple-400/20',
  violet: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 ring-1 ring-inset ring-violet-600/20 dark:ring-violet-400/20',
  fuchsia: 'bg-fuchsia-50 dark:bg-fuchsia-900/20 text-fuchsia-700 dark:text-fuchsia-300 ring-1 ring-inset ring-fuchsia-600/20 dark:ring-fuchsia-400/20',
  pink: 'bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-300 ring-1 ring-inset ring-pink-600/20 dark:ring-pink-400/20',
  rose: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 ring-1 ring-inset ring-rose-600/20 dark:ring-rose-400/20',
  emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/20',
  teal: 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 ring-1 ring-inset ring-teal-600/20 dark:ring-teal-400/20',
  cyan: 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-300 ring-1 ring-inset ring-cyan-600/20 dark:ring-cyan-400/20',
  sky: 'bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300 ring-1 ring-inset ring-sky-600/20 dark:ring-sky-400/20',
  lime: 'bg-lime-50 dark:bg-lime-900/20 text-lime-700 dark:text-lime-300 ring-1 ring-inset ring-lime-600/20 dark:ring-lime-400/20',
  amber: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 ring-1 ring-inset ring-amber-600/20 dark:ring-amber-400/20',
  orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 ring-1 ring-inset ring-orange-600/20 dark:ring-orange-400/20',
  slate: 'bg-slate-50 dark:bg-slate-900/20 text-slate-700 dark:text-slate-300 ring-1 ring-inset ring-slate-600/20 dark:ring-slate-400/20',
  gray: 'bg-gray-50 dark:bg-gray-900/20 text-gray-700 dark:text-gray-300 ring-1 ring-inset ring-gray-600/20 dark:ring-gray-400/20',
});

const DEFAULT_STATUS_COLOR = Object.freeze({
  active: 'green',
  inactive: 'gray',
  pending: 'yellow',
  approved: 'blue',
  completed: 'green',
  cancelled: 'red',
  draft: 'gray',
  success: 'green',
  warning: 'yellow',
  error: 'red',
  critical: 'red',
  info: 'blue',
  published: 'green',
  open: 'red',
  resolved: 'green',
  closed: 'gray',
  all: 'slate',
});

const PILL_BASE =
  'inline-flex items-center rounded-md px-2 py-1 transition-colors border';

const PILL_IDLE =
  `${PILL_BASE} border-slate-300 bg-white text-slate-600 ` +
  'dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300 ' +
  'hover:bg-slate-100 dark:hover:bg-slate-800';

const PILL_SELECTED =
  `${PILL_BASE} border-blue-500 bg-blue-50 text-blue-700 font-medium ` +
  'dark:border-blue-400 dark:bg-blue-900/20 dark:text-blue-300';

/**
 * @param {unknown} value
 * @returns {string}
 */
function normalizeKey(value) {
  if (value === null || value === undefined || value === '') return '';
  return String(value).toLowerCase().replace(/\s+/g, '_');
}

/**
 * @param {unknown} value
 * @param {Record<string, string>} [statusMapping]
 * @returns {string} colour id
 */
function resolveColorId(value, statusMapping = {}) {
  const key = normalizeKey(value);
  if (!key) return 'gray';
  const mapped = statusMapping[key] || statusMapping[value] || DEFAULT_STATUS_COLOR[key];
  if (mapped && COLOR_BADGE[mapped]) return mapped;
  if (COLOR_BADGE[key]) return key;
  return 'gray';
}

/**
 * Cell badge classes for type: 'badge' columns.
 *
 * @param {unknown} value
 * @param {{ statusMapping?: Record<string, string> } | null | undefined} column
 * @param {Record<string, string>} [statusMapping]
 * @returns {string}
 */
export function resolveStatusBadgeClass(value, column = null, statusMapping = {}) {
  const mapping = {
    ...DEFAULT_STATUS_COLOR,
    ...(statusMapping || {}),
    ...(column?.statusMapping || {}),
  };
  const colorId = resolveColorId(value, mapping);
  const badge = COLOR_BADGE[colorId] || COLOR_BADGE.gray;
  return `inline-flex items-center rounded-md font-medium ${badge}`;
}

/**
 * Filter option pill (selected vs idle). Uses status colour when selected and mapped.
 *
 * @param {unknown} value
 * @param {boolean} selected
 * @param {Record<string, string>} [statusMapping]
 * @returns {string}
 */
export function resolveFilterPillClass(value, selected, statusMapping = {}) {
  if (!selected) return PILL_IDLE;
  const key = normalizeKey(value);
  if (!key || key === 'all') return PILL_SELECTED;
  const colorId = resolveColorId(value, statusMapping);
  const badge = COLOR_BADGE[colorId] || COLOR_BADGE.blue;
  return `${PILL_BASE} font-medium border-transparent ${badge}`;
}
