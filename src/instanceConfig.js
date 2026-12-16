/**
 * Per-instance shell config. Nav chrome is shared; swap this object for another tenant.
 */
export const instanceConfig = {
  id: 'jackholding',
  name: 'JackHolding',
  initials: 'JH',
  /** Product shown under Products in the sidebar */
  productLabel: 'Roster',
  productSubtitle: 'Roster instance',
  productIcon: 'fas fa-calendar-days',
  productPath: '/roster',
  envLabel: 'DEV',
  envTone: 'dev',
  role: 'host',
};

/**
 * Standard sidebar groups for every instance host.
 * Management panels map to Features InfoBoard submenu ids in panadero-roster.
 */
export function createInstanceNav(config = instanceConfig) {
  const productPath = config.productPath || '/roster';
  return [
    {
      id: 'main',
      label: null,
      items: [{ id: 'overview', label: 'Overview', icon: 'fas fa-house', to: '/' }],
    },
    {
      id: 'products',
      label: 'Products',
      items: [
        {
          id: 'product',
          label: config.productLabel || 'Roster',
          icon: config.productIcon || 'fas fa-calendar-days',
          to: productPath,
          /** Opens panadero-roster Native tab */
          tab: 'native',
        },
      ],
    },
    {
      id: 'management',
      label: 'Management',
      items: [
        {
          id: 'preferences',
          label: 'Preferences',
          icon: 'fas fa-sliders',
          to: productPath,
          panel: 'preference',
        },
        {
          id: 'seeds',
          label: 'Seed data',
          icon: 'fas fa-seedling',
          to: productPath,
          panel: 'seed-data',
        },
      ],
    },
  ];
}
