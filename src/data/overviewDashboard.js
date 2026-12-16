/**
 * Overview dashboard seed — mirrors panadero-roster Unit readiness / Role mix.
 * Host-side demo until Overview can read live Options state.
 */

export const unitReadinessRows = [
  {
    id: 'alpha',
    name: 'Site Alpha',
    home: 16,
    target: 16,
    homePct: 100,
    targetPct: 100,
    status: 'strong',
  },
  {
    id: 'beta',
    name: 'Site Beta',
    home: 12,
    target: 12,
    homePct: 55,
    targetPct: 55,
    status: 'ok',
  },
  {
    id: 'gamma',
    name: 'Site Gamma',
    home: 6,
    target: 6,
    homePct: 28,
    targetPct: 28,
    status: 'ok',
  },
];

export const roleMixDistribution = [
  { name: 'Lead', count: 6, percentage: 18, color: '#93c5fd' },
  { name: 'Coordinator', count: 6, percentage: 18, color: '#2dd4bf' },
  { name: 'Specialist', count: 4, percentage: 12, color: '#a78bfa' },
  { name: 'Operator', count: 12, percentage: 35, color: '#fbbf24' },
  { name: 'Support', count: 4, percentage: 12, color: '#3b82f6' },
  { name: 'Trainee', count: 2, percentage: 6, color: '#f87171' },
];
